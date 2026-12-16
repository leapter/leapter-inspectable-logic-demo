#!/usr/bin/env node
/**
 * Copyright (c) 2026 Leapter GmbH. All rights reserved.
 */

import { execSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { assertEngine } from './engine.mjs';

const REPO = 'leapter/genielabs';
const TAG = 'leapter-tools-latest';

const vendorMapping = {
  'leapter-cli.cjs': [
    '.leapter-tools/cli/leapter-cli.cjs'
  ],
  'leapter-blueprint-viewer.vsix': [
    '.leapter-tools/leapter-blueprint-viewer.vsix',
    '.leapter-tools/cli/leapter-blueprint-viewer.vsix'
  ],
  'runtime-browser.mjs': [
    'packages/runtime-browser/runtime-browser.mjs'
  ],
  'runtime-browser.d.ts': [
    'packages/runtime-browser/runtime-browser.d.ts'
  ],
  'veritas_engine.wasm': [
    'packages/runtime-browser/veritas_engine.wasm'
  ],
  'wasm_exec.js': [
    'packages/runtime-browser/wasm_exec.js'
  ],
  'build-info.json': [
    '.leapter-tools/cli/build-info.json',
    '.leapter-tools/build-info.json'
  ]
};

const expectedFiles = [
  'leapter-cli.cjs',
  'leapter-blueprint-viewer.vsix',
  'runtime-browser.mjs',
  'runtime-browser.d.ts',
  'veritas_engine.wasm',
  'wasm_exec.js',
  'build-info.json',
  'SHA256SUMS'
];

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function getSHA256(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const hash = crypto.createHash('sha256');
  hash.update(fileBuffer);
  return hash.digest('hex');
}

function copyFileWithDir(src, dest) {
  const destDir = path.dirname(dest);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  fs.copyFileSync(src, dest);
}

// Lists every file below `dir` as a path relative to `dir` (sorted, [] if missing).
function listFilesRecursive(dir, base = dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listFilesRecursive(fullPath, base));
    } else if (entry.isFile()) {
      files.push(path.relative(base, fullPath));
    }
  }
  return files.sort();
}

// Maps each file below `dir` (relative path) to its SHA-256.
function hashFilesRecursive(dir) {
  const hashes = {};
  for (const relPath of listFilesRecursive(dir)) {
    hashes[relPath] = getSHA256(path.join(dir, relPath));
  }
  return hashes;
}

// Counts files that are new, changed or removed between two hash maps.
function countChangedFiles(before, after) {
  const names = new Set([...Object.keys(before), ...Object.keys(after)]);
  let changed = 0;
  for (const name of names) {
    if (before[name] !== after[name]) changed++;
  }
  return changed;
}

// Copies the generated Claude scaffold (skills + commands) into the repository
// `.claude/` directory. Only skill directories and command files that the CLI
// generated are touched; everything else under `.claude/` is left alone.
// Returns the number of skill/command files that are new, changed or removed.
function syncClaudeScaffold(scaffoldClaudeDir, repoClaudeDir) {
  let changed = 0;

  // Skills: replace each generated skill directory as a whole.
  const scaffoldSkillsDir = path.join(scaffoldClaudeDir, 'skills');
  const skillNames = fs.existsSync(scaffoldSkillsDir)
    ? fs.readdirSync(scaffoldSkillsDir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
    : [];
  for (const skillName of skillNames) {
    const srcDir = path.join(scaffoldSkillsDir, skillName);
    const destDir = path.join(repoClaudeDir, 'skills', skillName);
    const before = hashFilesRecursive(destDir);
    fs.rmSync(destDir, { recursive: true, force: true });
    for (const relPath of listFilesRecursive(srcDir)) {
      copyFileWithDir(path.join(srcDir, relPath), path.join(destDir, relPath));
    }
    changed += countChangedFiles(before, hashFilesRecursive(destDir));
    console.log(`  ✓ Skill refreshed: ${skillName}`);
  }

  // Commands: overwrite each generated command file.
  const scaffoldCommandsDir = path.join(scaffoldClaudeDir, 'commands');
  const commandNames = fs.existsSync(scaffoldCommandsDir)
    ? fs.readdirSync(scaffoldCommandsDir, { withFileTypes: true }).filter((e) => e.isFile()).map((e) => e.name)
    : [];
  for (const commandName of commandNames) {
    const srcFile = path.join(scaffoldCommandsDir, commandName);
    const destFile = path.join(repoClaudeDir, 'commands', commandName);
    const before = fs.existsSync(destFile) ? getSHA256(destFile) : null;
    copyFileWithDir(srcFile, destFile);
    if (before !== getSHA256(destFile)) changed++;
    console.log(`  ✓ Command refreshed: ${commandName}`);
  }

  return changed;
}

function main() {
  console.log('=== Leapter Tools Update Script ===');

  // 1. Check gh availability
  try {
    execSync('gh --version', { stdio: 'ignore' });
  } catch (err) {
    console.error('Error: "gh" CLI is not installed or not in PATH.');
    console.error('Please install GitHub CLI and authenticate.');
    process.exit(1);
  }

  // 2. Check gh auth status
  try {
    execSync('gh auth status', { stdio: 'ignore' });
  } catch (err) {
    console.error('Error: "gh" CLI is not authenticated.');
    console.error('Please run "gh auth login" to authenticate with GitHub.');
    process.exit(1);
  }

  // 3. Query release info
  let publishedAt = 'Unknown';
  try {
    publishedAt = execSync(`gh release view ${TAG} --repo ${REPO} --json publishedAt --jq .publishedAt`, { encoding: 'utf8' }).trim();
    console.log(`Release Tag: ${TAG}`);
    console.log(`Release Published: ${publishedAt}`);
  } catch (err) {
    console.error(`Error: Failed to view release ${TAG} in ${REPO}.`);
    console.error(err.message);
    process.exit(1);
  }

  // 4. Create temporary directory
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'leapter-tools-'));
  console.log(`Created temp directory for download: ${tempDir}`);

  try {
    // 5. Download assets
    console.log(`Downloading assets from ${REPO}@${TAG}...`);
    // Only the files this script uses: the release also holds the programs of
    // leapter-lab and leapter-cluster for every platform, more than 1 GB.
    const patterns = expectedFiles.map((name) => `--pattern "${name}"`).join(' ');
    execSync(`gh release download ${TAG} --repo ${REPO} --dir "${tempDir}" --clobber ${patterns}`, { stdio: 'inherit' });

    // 6. Validate downloaded files existence
    for (const filename of expectedFiles) {
      const filePath = path.join(tempDir, filename);
      if (!fs.existsSync(filePath)) {
        throw new Error(`Expected downloaded asset '${filename}' is missing from the download.`);
      }
    }

    // 7. Parse SHA256SUMS and verify checksums
    console.log('Verifying SHA256 checksums...');
    const sha256sumsContent = fs.readFileSync(path.join(tempDir, 'SHA256SUMS'), 'utf8');
    const expectedChecksums = {};
    for (const line of sha256sumsContent.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const parts = trimmed.split(/\s+/);
      if (parts.length < 2) continue;
      const hash = parts[0];
      let filename = parts[1];
      if (filename.startsWith('*')) {
        filename = filename.slice(1);
      }
      expectedChecksums[filename] = hash;
    }

    // Verify all mapping assets + build-info.json
    const filesToVerify = Object.keys(vendorMapping);
    for (const filename of filesToVerify) {
      const filePath = path.join(tempDir, filename);
      const actualHash = getSHA256(filePath);
      const expectedHash = expectedChecksums[filename];
      if (!expectedHash) {
        throw new Error(`No SHA256 checksum found for '${filename}' in SHA256SUMS.`);
      }
      if (actualHash !== expectedHash) {
        throw new Error(`SHA256 checksum mismatch for '${filename}'!\nExpected: ${expectedHash}\nActual:   ${actualHash}`);
      }
      console.log(`  ✓ Checksum verified: ${filename}`);
    }

    // The release rolls on, the language version of leapter/ does not. Stop here,
    // before any vendored file changes, unless this is the engine we pinned.
    const pin = assertEngine(tempDir);
    console.log(`  ✓ Browser engine matches the pin: ${pin.version}`);

    // 8. Load build info for reporting
    const buildInfoContent = fs.readFileSync(path.join(tempDir, 'build-info.json'), 'utf8');
    const buildInfo = JSON.parse(buildInfoContent);

    // 9. Vendor files
    console.log('Vendoring files to workspace locations...');
    const updatedFilesReport = [];
    for (const [filename, targets] of Object.entries(vendorMapping)) {
      const srcPath = path.join(tempDir, filename);
      const size = fs.statSync(srcPath).size;
      const info = buildInfo[filename] || {};
      
      for (const target of targets) {
        copyFileWithDir(srcPath, path.resolve(process.cwd(), target));
        updatedFilesReport.push({
          filename,
          target,
          size: formatBytes(size),
          commit: info.commit_short || 'unknown',
          built_at: info.built_at || 'unknown'
        });
      }
    }

    console.log('\n=== Update Report ===');
    console.log(`Release Published: ${publishedAt}`);
    console.log('------------------------------------------------------------------------------------------------------');
    console.log(`${'Asset Filename'.padEnd(32)} | ${'Target Path'.padEnd(52)} | ${'Size'.padEnd(10)} | ${'Commit'.padEnd(8)} | Built At`);
    console.log('------------------------------------------------------------------------------------------------------');
    for (const item of updatedFilesReport) {
      console.log(
        `${item.filename.padEnd(32)} | ` +
        `${item.target.padEnd(52)} | ` +
        `${item.size.padEnd(10)} | ` +
        `${item.commit.padEnd(8)} | ` +
        `${item.built_at}`
      );
    }
    console.log('------------------------------------------------------------------------------------------------------');

    // 10. Install/restore CLI dependencies
    console.log('\nInstalling/restoring Leapter CLI dependencies...');
    execSync('npm install --prefix .leapter-tools/cli', { stdio: 'inherit', cwd: process.cwd() });

    // 11. Refresh the generated Claude scaffold (skills + commands) from the vendored CLI
    console.log('\nRefreshing .claude skills and commands from the vendored CLI...');
    const scaffoldDir = path.join(tempDir, 'claude-scaffold');
    execSync(`.leapter-tools/cli/leapter init claude --dir "${scaffoldDir}"`, { stdio: 'inherit', cwd: process.cwd() });
    const changedScaffoldFiles = syncClaudeScaffold(
      path.join(scaffoldDir, '.claude'),
      path.resolve(process.cwd(), '.claude')
    );
    console.log('\n=== Claude Scaffold Report ===');
    console.log(`Skill/command files changed (new, changed or removed): ${changedScaffoldFiles}`);
    console.log('✓ .claude skills and commands match the vendored CLI.');

    // 12. Post-update conversion
    console.log('\nRunning pnpm convert:blueprints to refresh converted JSON blueprints...');
    execSync('pnpm run convert:blueprints', { stdio: 'inherit', cwd: process.cwd() });
    console.log('✓ Blueprints successfully refreshed with updated CLI.');

    console.log('\n🎉 Leapter tooling successfully updated to latest rolling release!');

  } finally {
    // Cleanup temp dir
    try {
      if (fs.existsSync(tempDir)) {
        console.log(`Cleaning up temporary directory ${tempDir}...`);
        fs.rmSync(tempDir, { recursive: true, force: true });
      }
    } catch (cleanupErr) {
      console.error('Warning: Failed to clean up temp directory:', cleanupErr.message);
    }
  }
}

main();
