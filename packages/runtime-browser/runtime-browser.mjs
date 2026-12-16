var Qu = Object.defineProperty;
var hn = (e, t) => {
  for (var n in t)
    Qu(e, n, { get: t[n], enumerable: !0 });
};

// ../../node_modules/.pnpm/uuid@11.1.1/node_modules/uuid/dist/esm-browser/stringify.js
var B = [];
for (let e = 0; e < 256; ++e)
  B.push((e + 256).toString(16).slice(1));
function vo(e, t = 0) {
  return (B[e[t + 0]] + B[e[t + 1]] + B[e[t + 2]] + B[e[t + 3]] + "-" + B[e[t + 4]] + B[e[t + 5]] + "-" + B[e[t + 6]] + B[e[t + 7]] + "-" + B[e[t + 8]] + B[e[t + 9]] + "-" + B[e[t + 10]] + B[e[t + 11]] + B[e[t + 12]] + B[e[t + 13]] + B[e[t + 14]] + B[e[t + 15]]).toLowerCase();
}

// ../../node_modules/.pnpm/uuid@11.1.1/node_modules/uuid/dist/esm-browser/rng.js
var bn, el = new Uint8Array(16);
function xn() {
  if (!bn) {
    if (typeof crypto > "u" || !crypto.getRandomValues)
      throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    bn = crypto.getRandomValues.bind(crypto);
  }
  return bn(el);
}

// ../../node_modules/.pnpm/uuid@11.1.1/node_modules/uuid/dist/esm-browser/native.js
var tl = typeof crypto < "u" && crypto.randomUUID && crypto.randomUUID.bind(crypto), Tn = { randomUUID: tl };

// ../../node_modules/.pnpm/uuid@11.1.1/node_modules/uuid/dist/esm-browser/v4.js
function nl(e, t, n) {
  if (Tn.randomUUID && !t && !e)
    return Tn.randomUUID();
  e = e || {};
  let r = e.random ?? e.rng?.() ?? xn();
  if (r.length < 16)
    throw new Error("Random bytes length must be >= 16");
  if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
    if (n = n || 0, n < 0 || n + 16 > t.length)
      throw new RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
    for (let o = 0; o < 16; ++o)
      t[n + o] = r[o];
    return t;
  }
  return vo(r);
}
var _n = nl;

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/util.js
var w = {};
hn(w, {
  BIGINT_FORMAT_RANGES: () => ft,
  CONSTANT_CATCH: () => No,
  Class: () => vn,
  NUMBER_FORMAT_RANGES: () => je,
  aborted: () => te,
  allowsEval: () => An,
  assert: () => cl,
  assertEqual: () => rl,
  assertIs: () => sl,
  assertNever: () => al,
  assertNotEqual: () => ol,
  assignProp: () => K,
  attachSchema: () => Fe,
  base64ToUint8Array: () => Ro,
  base64urlToUint8Array: () => Il,
  cached: () => ke,
  captureStackTrace: () => pt,
  cleanEnum: () => El,
  cleanRegex: () => Ze,
  clone: () => ee,
  cloneDef: () => pl,
  codePointLength: () => Be,
  constantCatch: () => Po,
  createTransparentProxy: () => hl,
  defineLazy: () => In,
  defineLazyInternal: () => S,
  derived: () => Ol,
  esc: () => kn,
  escapeRegex: () => ue,
  explicitlyAborted: () => $n,
  extend: () => Tl,
  finalizeIssue: () => ne,
  floatSafeRemainder: () => En,
  getElementAtPath: () => dl,
  getEnumValues: () => Ee,
  getLengthableOrigin: () => Ve,
  getParsedType: () => yl,
  getSizableOrigin: () => Oo,
  hexToUint8Array: () => Cl,
  hide: () => yt,
  installLazyProp: () => Pl,
  isObject: () => Te,
  isPlainObject: () => he,
  issue: () => Ae,
  joinValues: () => lt,
  jsonStringifyReplacer: () => Ie,
  members: () => Pn,
  merge: () => wl,
  mergeDefs: () => ce,
  normalizeParams: () => _,
  nullish: () => Sn,
  numKeys: () => gl,
  objectClone: () => ul,
  omit: () => xl,
  optionalKeys: () => Rn,
  own: () => ye,
  parsedType: () => Nn,
  partial: () => zl,
  pick: () => bl,
  prefixIssues: () => le,
  primitiveTypes: () => Co,
  promiseAllObject: () => fl,
  propertyKeyTypes: () => On,
  randomString: () => ml,
  rawShape: () => Ce,
  required: () => vl,
  safeExtend: () => _l,
  shallowClone: () => ko,
  sizeCaps: () => gt,
  slugify: () => Cn,
  stringifyPrimitive: () => dt,
  toZod: () => il,
  uint8ArrayToBase64: () => $o,
  uint8ArrayToBase64url: () => kl,
  uint8ArrayToHex: () => Al,
  unwrapMessage: () => Se
});
function rl(e) {
  return e;
}
function ol(e) {
  return e;
}
function il() {
  return (e) => e;
}
function sl(e) {
}
function al(e) {
  throw new Error("Unexpected value in exhaustive check");
}
function cl(e) {
}
function Ee(e) {
  let t = Object.values(e).filter((r) => typeof r == "number");
  return Object.entries(e).filter(([r, o]) => t.indexOf(+r) === -1).map(([r, o]) => o);
}
function lt(e, t = "|") {
  return e.map((n) => dt(n)).join(t);
}
function Ie(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
var zn = class {
  constructor(t) {
    this._getter = t, this._value = void 0;
  }
  get value() {
    let t = this._getter;
    return t !== void 0 && (this._value = t(), this._getter = void 0), this._value;
  }
};
function ke(e) {
  return new zn(e);
}
function Sn(e) {
  return e == null;
}
function Ze(e) {
  let t = e.startsWith("^") ? 1 : 0, n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function En(e, t) {
  let n = e / t, r = Math.round(n), o = 4 * Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < o ? 0 : n - r;
}
var So = /* @__PURE__ */ Symbol("evaluating");
function In(e, t, n) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== So)
        return r === void 0 && (r = So, r = n()), r;
    },
    set(o) {
      Object.defineProperty(e, t, {
        value: o
        // configurable: true,
      });
    },
    configurable: !0
  });
}
function ul(e) {
  return Object.create(Object.getPrototypeOf(e), Object.getOwnPropertyDescriptors(e));
}
function K(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function Ce(e) {
  let t = Object.getOwnPropertyDescriptor(e, "shape");
  return t?.get ? t.get.raw : t?.value;
}
function ae(e) {
  return Ce(e._zod.def) ?? e._zod.def.shape;
}
function Eo(e, t, n) {
  Object.defineProperty(e, t, {
    get() {
      let r = n();
      return K(this, t, r), r;
    },
    enumerable: !0,
    configurable: !0
  });
}
function Io(e, t, n) {
  t in e ? K(e, t, n) : e[t] = n;
}
function xe(e, t, n, r) {
  let o = ae(t);
  for (let i of n) {
    let s = Object.getOwnPropertyDescriptor(o, i);
    s.enumerable && (s.get ? Eo(e, i, () => {
      let a = t._zod.def.shape[i];
      return r ? r(a, i) : a;
    }) : Io(e, i, r ? r(s.value, i) : s.value));
  }
}
function ll(e, t) {
  for (let n of Reflect.ownKeys(t)) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.enumerable && (r.get ? Eo(e, n, () => t[n]) : Io(e, n, r.value));
  }
}
function ce(...e) {
  let t = {};
  for (let n of e) {
    let r = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, r);
  }
  return Object.defineProperties({}, t);
}
function pl(e) {
  return ce(e._zod.def);
}
function dl(e, t) {
  return t ? t.reduce((n, r) => n?.[r], e) : e;
}
function fl(e) {
  let t = Object.keys(e), n = t.map((r) => e[r]);
  return Promise.all(n).then((r) => {
    let o = {};
    for (let i = 0; i < t.length; i++)
      o[t[i]] = r[i];
    return o;
  });
}
function ml(e = 10) {
  let t = "abcdefghijklmnopqrstuvwxyz", n = "";
  for (let r = 0; r < e; r++)
    n += t[Math.floor(Math.random() * t.length)];
  return n;
}
function kn(e) {
  return JSON.stringify(e);
}
function Cn(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var pt = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {
};
function Te(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
var An = /* @__PURE__ */ ke(() => {
  if (W.jitless || typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare"))
    return !1;
  try {
    let e = Function;
    return new e(""), !0;
  } catch {
    return !1;
  }
});
function he(e) {
  if (Te(e) === !1)
    return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != "function")
    return !0;
  let n = t.prototype;
  return !(Te(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function ko(e) {
  return he(e) ? { ...e } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
}
function gl(e) {
  let t = 0;
  for (let n in e)
    Object.prototype.hasOwnProperty.call(e, n) && t++;
  return t;
}
var yl = (e) => {
  let t = typeof e;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      return Array.isArray(e) ? "array" : e === null ? "null" : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? "promise" : typeof Map < "u" && e instanceof Map ? "map" : typeof Set < "u" && e instanceof Set ? "set" : typeof Date < "u" && e instanceof Date ? "date" : typeof File < "u" && e instanceof File ? "file" : "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
}, On = /* @__PURE__ */ new Set(["string", "number", "symbol"]), Co = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function ue(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function ee(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (r._zod.parent = e), r;
}
function _(e) {
  let t = e;
  if (!t)
    return {};
  if (typeof t == "string")
    return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? { ...t, error: () => t.error } : t;
}
function hl(e) {
  let t;
  return new Proxy({}, {
    get(n, r, o) {
      return t ?? (t = e()), Reflect.get(t, r, o);
    },
    set(n, r, o, i) {
      return t ?? (t = e()), Reflect.set(t, r, o, i);
    },
    has(n, r) {
      return t ?? (t = e()), Reflect.has(t, r);
    },
    deleteProperty(n, r) {
      return t ?? (t = e()), Reflect.deleteProperty(t, r);
    },
    ownKeys(n) {
      return t ?? (t = e()), Reflect.ownKeys(t);
    },
    getOwnPropertyDescriptor(n, r) {
      return t ?? (t = e()), Reflect.getOwnPropertyDescriptor(t, r);
    },
    defineProperty(n, r, o) {
      return t ?? (t = e()), Reflect.defineProperty(t, r, o);
    }
  });
}
function dt(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function Rn(e) {
  return Object.keys(e).filter((t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional");
}
var je = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}, ft = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function bl(e, t) {
  let n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  let i = {};
  return xe(i, e, mt(e, t)), ee(e, ce(n, { shape: i, checks: [] }));
}
function mt(e, t) {
  let n = ae(e), r = [];
  for (let o of Reflect.ownKeys(t)) {
    if (!Object.getOwnPropertyDescriptor(n, o)?.enumerable)
      throw new Error(`Unrecognized key: "${String(o)}"`);
    t[o] && r.push(o);
  }
  return r;
}
function xl(e, t) {
  let n = e._zod.def, r = n.checks;
  if (r && r.length > 0)
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  let i = new Set(mt(e, t)), s = {};
  return xe(s, e, Reflect.ownKeys(ae(e)).filter((a) => !i.has(a))), ee(e, ce(n, { shape: s, checks: [] }));
}
function Tl(e, t) {
  if (!he(t))
    throw new Error("Invalid input to extend: expected a plain object");
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let o = ae(e);
    for (let i of Reflect.ownKeys(t))
      if (Object.getOwnPropertyDescriptor(o, i) !== void 0)
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  return ee(e, ce(e._zod.def, { shape: Ao(e, t) }));
}
function Ao(e, t) {
  let n = {};
  return xe(n, e, Reflect.ownKeys(ae(e))), ll(n, t), n;
}
function _l(e, t) {
  if (!he(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  return ee(e, ce(e._zod.def, { shape: Ao(e, t) }));
}
function wl(e, t) {
  if (!t?._zod?.def)
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  if (e._zod.def.checks?.length)
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  let n = {};
  xe(n, e, Reflect.ownKeys(ae(e))), xe(n, t, Reflect.ownKeys(ae(t)));
  let r = ce(e._zod.def, {
    shape: n,
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? []
  });
  return ee(e, r);
}
function zl(e, t, n, r = "partial") {
  let i = t._zod.def.checks;
  if (i && i.length > 0)
    throw new Error(`.${r}() cannot be used on object schemas containing refinements`);
  let a = n ? new Set(mt(t, n)) : void 0, c = {};
  return xe(c, t, Reflect.ownKeys(ae(t)), e && ((l, u) => a && !a.has(u) ? l : new e({ type: "optional", innerType: l }))), ee(t, ce(t._zod.def, { shape: c, checks: [] }));
}
function vl(e, t, n) {
  let r = n ? new Set(mt(t, n)) : void 0, o = {};
  return xe(o, t, Reflect.ownKeys(ae(t)), (i, s) => (
    // overwrite with non-optional
    r && !r.has(s) ? i : new e({ type: "nonoptional", innerType: i })
  )), ee(t, ce(t._zod.def, { shape: o }));
}
function te(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0)
      return !0;
  return !1;
}
function $n(e, t = 0) {
  if (e.aborted === !0)
    return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1)
      return !0;
  return !1;
}
function le(e, t) {
  return t.map((n) => {
    var r;
    return (r = n).path ?? (r.path = []), n.path.unshift(e), n;
  });
}
function Se(e) {
  return typeof e == "string" ? e : e?.message;
}
function gt(e) {
  let t = [];
  for (let n of e ?? []) {
    let r = n._zod.def;
    if (!/_(length|size)$|_equals$/.test(r.check))
      break;
    let o = r.maximum ?? r.length ?? r.size;
    o >= 0 && t.push([o, n]);
  }
  return t;
}
function Fe(e, t, n) {
  var r;
  for (let o = t; o < e.length; o++)
    (r = e[o]).schema ?? (r.schema = n);
}
function ne(e, t, n) {
  var r;
  let o = e.inst?._zod?.traits;
  o?.has("$ZodType") && (o.has("$ZodCheck") ? (r = e).schema ?? (r.schema = e.inst) : e.schema = e.inst);
  let i = e.schema !== e.inst ? e.schema?._zod.def?.error : void 0, s = e.message ? e.message : Se(e.inst?._zod.def?.error?.(e)) ?? Se(i?.(e)) ?? Se(t?.error?.(e)) ?? Se(n.customError?.(e)) ?? Se(n.localeError?.(e)) ?? "Invalid input", a = {};
  for (let c of Object.keys(e))
    c === "inst" || c === "schema" || c === "continue" || c === "input" || c === "__proto__" || (a[c] = e[c]);
  return a.path ?? (a.path = []), a.message = s, t?.reportInput && (a.input = e.input), a;
}
function Oo(e) {
  return e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof File ? "file" : "unknown";
}
var Sl = /[\uD800-\uDBFF]/;
function Be(e) {
  let t = e.length;
  if (!Sl.test(e))
    return t;
  let n = t;
  for (let r = 0; r < t - 1; r++)
    (e.charCodeAt(r) & 64512) === 55296 && (e.charCodeAt(r + 1) & 64512) === 56320 && (n--, r++);
  return n;
}
function Ve(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Nn(e) {
  let t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object": {
      if (e === null)
        return "null";
      if (Array.isArray(e))
        return "array";
      let n = e;
      if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor)
        return n.constructor.name;
    }
  }
  return t;
}
function Ae(...e) {
  let [t, n, r] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: r
  } : { ...t };
}
function El(e) {
  return Object.entries(e).filter(([t, n]) => Number.isNaN(Number.parseInt(t, 10))).map((t) => t[1]);
}
function Ro(e) {
  let t = atob(e), n = new Uint8Array(t.length);
  for (let r = 0; r < t.length; r++)
    n[r] = t.charCodeAt(r);
  return n;
}
function $o(e) {
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += String.fromCharCode(e[n]);
  return btoa(t);
}
function Il(e) {
  let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = "=".repeat((4 - t.length % 4) % 4);
  return Ro(t + n);
}
function kl(e) {
  return $o(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function Cl(e) {
  let t = e.replace(/^0x/, "");
  if (t.length % 2 !== 0)
    throw new Error("Invalid hex string length");
  let n = new Uint8Array(t.length / 2);
  for (let r = 0; r < t.length; r += 2)
    n[r / 2] = Number.parseInt(t.slice(r, r + 2), 16);
  return n;
}
function Al(e) {
  return Array.from(e).map((t) => t.toString(16).padStart(2, "0")).join("");
}
var vn = class {
  constructor(...t) {
  }
};
function Pn(e, t) {
  for (let n in t) {
    let r = Object.getOwnPropertyDescriptor(t, n);
    r.get ? Object.defineProperty(e, n, { ...r, enumerable: !1 }) : Rl(e, n, r.value);
  }
}
function ye(e, t, n, r = !0) {
  return Object.defineProperty(e, t, { configurable: !0, writable: !0, enumerable: r, value: n }), n;
}
function yt(e, t, n) {
  return ye(e, t, n, !1);
}
// @__NO_SIDE_EFFECTS__
function Ol(e, t) {
  for (let n in e) {
    let r = e[n];
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !0,
      get() {
        return ye(this, n, r(this));
      },
      set(o) {
        ye(this, n, o);
      }
    });
  }
  return t;
}
function Rl(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    get() {
      return this == null ? n : ye(this, t, n.bind(this));
    },
    set(r) {
      ye(this, t, r);
    }
  });
}
function $l(e, t) {
  let n = Object.getPrototypeOf(e);
  return t in n ? void 0 : n;
}
var wn, ge = !1, Nl = {
  configurable: !0,
  get() {
    ge = !0;
  }
};
function S(e, t, n) {
  let r = Object.getPrototypeOf(e._zod);
  if (t in r && wn !== e._zod) {
    wn = void 0;
    return;
  }
  wn = e._zod, Object.defineProperty(r, t, {
    configurable: !0,
    get() {
      Object.defineProperty(this, t, Nl);
      let o = ge;
      ge = !1;
      try {
        let i = n(this);
        return ge ? delete this[t] : Object.defineProperty(this, t, { configurable: !0, writable: !0, value: i }), ge = ge || o, i;
      } catch (i) {
        throw delete this[t], ge = ge || o, i;
      }
    },
    set(o) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, value: o });
    }
  });
}
function Pl(e, t, n, r) {
  let o = $l(e, t);
  o && Object.defineProperty(o, t, {
    configurable: !0,
    get() {
      let i = { configurable: !0, writable: !0, enumerable: r, value: void 0 };
      return Object.defineProperty(this, t, i), i.value = n(this), Object.defineProperty(this, t, i), i.value;
    },
    set(i) {
      Object.defineProperty(this, t, { configurable: !0, writable: !0, enumerable: r, value: i });
    }
  });
}
var No = "~constantCatch";
function Po(e) {
  let t = () => e;
  return t[No] = !0, t;
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/core.js
var Lo;
var Ln = { value: void 0, enumerable: !1 }, Do = "captureStackTrace" in Error ? Error : null;
function Ll(e) {
  let t = Do;
  if (t) {
    let n = t.stackTraceLimit;
    if (typeof n == "number") {
      try {
        t.stackTraceLimit = 0;
      } catch {
        return Do = null, new e();
      }
      try {
        return new e();
      } finally {
        t.stackTraceLimit = n;
      }
    }
  }
  return new e();
}
// @__NO_SIDE_EFFECTS__
function f(e, t, n, r) {
  let o = {};
  function i(m) {
    this.def = m, this.constr = d, this.traits = /* @__PURE__ */ new Set();
  }
  i.prototype = o;
  let s = n, a = s && /* @__PURE__ */ new WeakSet();
  function c(m, g) {
    if (m._zod) {
      if (m._zod.traits.has(e))
        return;
    } else {
      Ln.value = new i(g);
      try {
        Object.defineProperty(m, "_zod", Ln);
      } finally {
        Ln.value = void 0;
      }
    }
    if (m._zod.traits.add(e), t(m, g), a) {
      let x = Object.getPrototypeOf(m), T = m._zod.constr.prototype, I = x;
      for (; I && I !== T; )
        I = Object.getPrototypeOf(I);
      let J = I ?? x;
      a.has(J) || (a.add(J), Pn(J, s));
    }
    let y = d.prototype;
    for (let x in y)
      Object.prototype.hasOwnProperty.call(y, x) && (x in m || (m[x] = y[x].bind(m)));
  }
  let l = r?.Parent ?? Object;
  class u extends l {
  }
  Object.defineProperty(u, "name", { value: e });
  function d(m) {
    let g = r?.Parent ? Ll(u) : this;
    c(g, m);
    let y = g._zod.deferred;
    if (y) {
      for (let T of y)
        T();
      g._zod.deferred = void 0;
    }
    let x = globalThis.__zod_globalConfig?.postProcessor;
    return x && x(g), g;
  }
  return Object.defineProperty(d, "init", { value: c }), Object.defineProperty(d, Symbol.hasInstance, {
    value: (m) => r?.Parent && m instanceof r.Parent ? !0 : m?._zod?.traits?.has(e)
  }), Object.defineProperty(d, "name", { value: e }), d;
}
var re = class extends Error {
  constructor() {
    super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
  }
}, Oe = class extends Error {
  constructor(t) {
    super(`Encountered unidirectional transform during encode: ${t}`), this.name = "ZodEncodeError";
  }
};
(Lo = globalThis).__zod_globalConfig ?? (Lo.__zod_globalConfig = {});
var W = globalThis.__zod_globalConfig;
function H(e) {
  return e && Object.assign(W, e), W;
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/errors.js
function Dl() {
  let e = this._zod;
  return e.message ?? (e.message = JSON.stringify(e.def, Ie, 2)), e.message;
}
function Ml(e) {
  this._zod.message = e;
}
var Zl = {
  get: Dl,
  set: Ml,
  enumerable: !0,
  configurable: !0
}, Mn = { value: void 0, enumerable: !1 }, Mo = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]), Zo = (e, t) => {
  e.name = "$ZodError", Mn.value = t, Object.defineProperty(e, "issues", Mn), Mn.value = void 0, Object.defineProperty(e, "message", Zl);
  let n = Object.getPrototypeOf(e);
  Mo.has(n) || (Mo.add(n), Object.defineProperty(n, "toString", {
    configurable: !0,
    enumerable: !1,
    get() {
      let r = () => this.message;
      return Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, "toString", { value: r, configurable: !0, writable: !0 });
    }
  }));
}, jo = f("$ZodError", Zo), lg = f("$ZodError", Zo, void 0, {
  Parent: Error
});
function jl(e, t, n) {
  return Object.prototype.hasOwnProperty.call(e, t) || (t === "__proto__" ? Object.defineProperty(e, t, { value: n(), writable: !0, enumerable: !0, configurable: !0 }) : e[t] = n()), e[t];
}
function Fo(e, t = (n) => n.message) {
  let n = {}, r = [];
  for (let o of e.issues)
    o.path.length > 0 ? jl(n, o.path[0], () => []).push(t(o)) : r.push(t(o));
  return { formErrors: r, fieldErrors: n };
}
function Bo(e, t = (n) => n.message) {
  let n = { _errors: [] }, r = (o, i = []) => {
    for (let s of o.issues)
      if (s.code === "invalid_union" && s.errors.length)
        s.errors.map((a) => r({ issues: a }, [...i, ...s.path]));
      else if (s.code === "invalid_key")
        r({ issues: s.issues }, [...i, ...s.path]);
      else if (s.code === "invalid_element")
        r({ issues: s.issues }, [...i, ...s.path]);
      else {
        let a = [...i, ...s.path];
        if (a.length === 0)
          n._errors.push(t(s));
        else {
          let c = n, l = 0;
          for (; l < a.length; ) {
            let u = a[l], d = l === a.length - 1;
            if (u === "_errors") {
              d && c._errors.push(t(s)), l++;
              continue;
            }
            Object.prototype.hasOwnProperty.call(c, u) || Object.defineProperty(c, u, {
              value: { _errors: [] },
              enumerable: !0,
              writable: !0,
              configurable: !0
            });
            let m = c[u];
            d && m._errors.push(t(s)), c = m, l++;
          }
        }
      }
  };
  return r(e), n;
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/parse.js
function ht(e, t) {
  return { callee: t?.callee ?? e, Err: t?.Err };
}
var bt = (e) => {
  let t = (n, r, o, i) => {
    let s = o ? { ...o, async: !1 } : { async: !1 }, a = n._zod.run({ value: r, issues: [] }, s);
    if (a instanceof Promise)
      throw new re();
    if (a.issues.length) {
      let c = new (i?.Err ?? e)(a.issues.map((l) => ne(l, s, H())));
      throw pt(c, i?.callee ?? t), c;
    }
    return a.value;
  };
  return t;
};
var xt = (e) => {
  let t = async (n, r, o, i) => {
    let s = o ? { ...o, async: !0 } : { async: !0 }, a = n._zod.run({ value: r, issues: [] }, s);
    if (a instanceof Promise && (a = await a), a.issues.length) {
      let c = new (i?.Err ?? e)(a.issues.map((l) => ne(l, s, H())));
      throw pt(c, i?.callee ?? t), c;
    }
    return a.value;
  };
  return t;
};
var Tt = (e) => (t, n, r) => {
  let o = r ? { ...r, async: !1 } : { async: !1 }, i = t._zod.run({ value: n, issues: [] }, o);
  if (i instanceof Promise)
    throw new re();
  return i.issues.length ? Vo(e, i.issues, o) : { success: !0, data: i.value };
};
function Vo(e, t, n) {
  let r;
  return {
    success: !1,
    get error() {
      return r || (r = new e(t.map((o) => ne(o, n, H()))), t = void 0, n = void 0), r;
    },
    set error(o) {
      r = o, t = void 0, n = void 0;
    }
  };
}
var _t = (e) => async (t, n, r) => {
  let o = r ? { ...r, async: !0 } : { async: !0 }, i = t._zod.run({ value: n, issues: [] }, o);
  return i instanceof Promise && (i = await i), i.issues.length ? Vo(e, i.issues, o) : { success: !0, data: i.value };
};
var Fl = /* @__PURE__ */ Symbol.for("zod.compile.invalid"), Bl = /* @__PURE__ */ Symbol.for("zod.compile.fallback"), Zn = ((e, t, n) => {
  let r = e._zod.bag.validator;
  if (r !== void 0) {
    if (r(t) !== Fl)
      return !0;
    if (r.definite === !0 && n === void 0)
      return !1;
  }
  return Vl(e, t, n);
});
function Vl(e, t, n) {
  let r = n ? { ...n, async: !1, abortEarly: !0 } : { async: !1, abortEarly: !0 }, o = e._zod.bag.fallbackRun, i;
  if (o ? (r[Bl] = !0, i = o({ value: t, issues: [] }, r)) : i = e._zod.run({ value: t, issues: [] }, r), i instanceof Promise)
    throw new re();
  return i.issues.length === 0;
}
var jn = async (e, t, n) => {
  let r = n ? { ...n, async: !0, abortEarly: !0 } : { async: !0, abortEarly: !0 }, o = e._zod.run({ value: t, issues: [] }, r);
  return o instanceof Promise && (o = await o), o.issues.length === 0;
}, Uo = (e) => {
  let t = bt(e), n = (r, o, i, s) => {
    let a = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return t(r, o, a, ht(n, s));
  };
  return n;
};
var Jo = (e) => {
  let t = bt(e), n = (r, o, i, s) => t(r, o, i, ht(n, s));
  return n;
};
var Go = (e) => {
  let t = xt(e), n = async (r, o, i, s) => {
    let a = i ? { ...i, direction: "backward" } : { direction: "backward" };
    return await t(r, o, a, ht(n, s));
  };
  return n;
};
var Ko = (e) => {
  let t = xt(e), n = async (r, o, i, s) => await t(r, o, i, ht(n, s));
  return n;
};
var Wo = (e) => (t, n, r) => {
  let o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return Tt(e)(t, n, o);
};
var Yo = (e) => (t, n, r) => Tt(e)(t, n, r);
var qo = (e) => async (t, n, r) => {
  let o = r ? { ...r, direction: "backward" } : { direction: "backward" };
  return _t(e)(t, n, o);
};
var Ho = (e) => async (t, n, r) => _t(e)(t, n, r);

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/regexes.js
var Xo = /^[cC][0-9a-z]{6,}$/, Qo = /^[0-9a-z]+$/, ei = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/, ti = /^[0-9a-vA-V]{20}$/, ni = /^[A-Za-z0-9]{27}$/, ri = /^[a-zA-Z0-9_-]{21}$/;
function oi(e) {
  return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
}
var ii = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var si = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Bn = (e) => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
var ai = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var Ul = "^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
function ci() {
  return new RegExp(Ul, "u");
}
var ui = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, li = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var pi = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, di = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, fi = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, mi = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var gi = /^https?$/, yi = /^\+[1-9]\d{6,14}$/;
var hi = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
function Jl(e) {
  return new RegExp(`^${e}$`);
}
var bi = /* @__PURE__ */ Jl(hi);
function Fn(e) {
  let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : e.seconds ? `${t}:[0-5]\\d(?:\\.\\d+)?` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function xi(e) {
  return new RegExp(`^${Fn(e)}$`);
}
function Ti(e) {
  let t = ["Z"];
  e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  let n = `${Fn({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`, r = e.local ? `${n}|${Fn({ precision: e.precision })}` : n;
  return new RegExp(`^${hi}T(?:${r})$`);
}
var _i = /^[\s\S]{0,}$/;
var Vn = /^-?\d+$/, Ue = /^-?\d+(?:\.\d+)?$/, wi = /^(?:true|false)$/i, zi = /^null$/i;
var vi = /^[^A-Z]*$/, Si = /^[^a-z]*$/;

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/checks.js
var V = /* @__PURE__ */ f("$ZodCheck", (e, t) => {
  var n;
  e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
});
var Un = (e) => {
  let t = e.value;
  return !Sn(t) && t.length !== void 0;
}, wt = {
  number: "number",
  bigint: "bigint",
  object: "date"
}, Jn = /* @__PURE__ */ f("$ZodCheckLessThan", (e, t) => {
  V.init(e, t);
  let n = wt[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
      origin: wt[typeof r.value] ?? n,
      code: "too_big",
      maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Gn = /* @__PURE__ */ f("$ZodCheckGreaterThan", (e, t) => {
  V.init(e, t);
  let n = wt[typeof t.value];
  e._zod.check = (r) => {
    (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
      origin: wt[typeof r.value] ?? n,
      code: "too_small",
      minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
      input: r.value,
      inclusive: t.inclusive,
      inst: e,
      continue: !t.abort
    });
  };
}), Ei = /* @__PURE__ */ f("$ZodCheckMultipleOf", (e, t) => {
  V.init(e, t), e._zod.check = (n) => {
    if (typeof n.value != typeof t.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    (typeof n.value == "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      t.value !== BigInt(0) && n.value % t.value === BigInt(0)
    ) : En(n.value, t.value) === 0) || n.issues.push({
      origin: typeof n.value,
      code: "not_multiple_of",
      divisor: t.value,
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ii = /* @__PURE__ */ f("$ZodCheckNumberFormat", (e, t) => {
  V.init(e, t), t.format = t.format || "float64";
  let n = t.format?.includes("int"), r = n ? "int" : "number", [o, i] = je[t.format];
  e._zod.check = (s) => {
    let a = s.value;
    if (n) {
      if (!Number.isInteger(a)) {
        s.issues.push({
          expected: r,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: a,
          inst: e
        });
        return;
      }
      if (!Number.isSafeInteger(a)) {
        a > 0 ? s.issues.push({
          input: a,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }) : s.issues.push({
          input: a,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        });
        return;
      }
    }
    a < o && s.issues.push({
      origin: "number",
      input: a,
      code: "too_small",
      minimum: o,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    }), a > i && s.issues.push({
      origin: "number",
      input: a,
      code: "too_big",
      maximum: i,
      inclusive: !0,
      inst: e,
      continue: !t.abort
    });
  };
});
var ki = /* @__PURE__ */ f("$ZodCheckMaxLength", (e, t) => {
  var n;
  V.init(e, t), (n = e._zod.def).when ?? (n.when = Un), e._zod.check = (r) => {
    let o = r.value, i = o.length;
    if ((typeof o == "string" && i > t.maximum ? Be(o) : i) <= t.maximum)
      return;
    let a = Ve(o);
    r.issues.push({
      origin: a,
      code: "too_big",
      maximum: t.maximum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Ci = /* @__PURE__ */ f("$ZodCheckMinLength", (e, t) => {
  var n;
  V.init(e, t), (n = e._zod.def).when ?? (n.when = Un), e._zod.check = (r) => {
    let o = r.value, i = o.length;
    if ((typeof o == "string" && i >= t.minimum && i < t.minimum * 2 ? Be(o) : i) >= t.minimum)
      return;
    let a = Ve(o);
    r.issues.push({
      origin: a,
      code: "too_small",
      minimum: t.minimum,
      inclusive: !0,
      input: o,
      inst: e,
      continue: !t.abort
    });
  };
}), Ai = /* @__PURE__ */ f("$ZodCheckLengthEquals", (e, t) => {
  var n;
  V.init(e, t), (n = e._zod.def).when ?? (n.when = Un), e._zod.check = (r) => {
    let o = r.value, i = o.length, s = typeof o == "string" && i >= t.length && i <= t.length * 2 ? Be(o) : i;
    if (s === t.length)
      return;
    let a = Ve(o), c = s > t.length;
    r.issues.push({
      origin: a,
      ...c ? { code: "too_big", maximum: t.length } : { code: "too_small", minimum: t.length },
      inclusive: !0,
      exact: !0,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Ge = /* @__PURE__ */ f("$ZodCheckStringFormat", (e, t) => {
  var n, r;
  V.init(e, t), t.pattern ? (n = e._zod).check ?? (n.check = (o) => {
    t.pattern.lastIndex = 0, !t.pattern.test(o.value) && o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: t.format,
      input: o.value,
      ...t.pattern ? { pattern: t.pattern.toString() } : {},
      inst: e,
      continue: !t.abort
    });
  }) : (r = e._zod).check ?? (r.check = () => {
  });
}), Oi = /* @__PURE__ */ f("$ZodCheckRegex", (e, t) => {
  Ge.init(e, t), e._zod.check = (n) => {
    t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: n.value,
      pattern: t.pattern.toString(),
      inst: e,
      continue: !t.abort
    });
  };
}), Ri = /* @__PURE__ */ f("$ZodCheckLowerCase", (e, t) => {
  t.pattern ?? (t.pattern = vi), Ge.init(e, t);
}), $i = /* @__PURE__ */ f("$ZodCheckUpperCase", (e, t) => {
  t.pattern ?? (t.pattern = Si), Ge.init(e, t);
}), Ni = /* @__PURE__ */ f("$ZodCheckIncludes", (e, t) => {
  V.init(e, t);
  let n = ue(t.includes), r = new RegExp(typeof t.position == "number" ? `^.{${t.position},}${n}` : n);
  t.pattern = r, e._zod.check = (o) => {
    o.value.includes(t.includes, t.position) || o.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: t.includes,
      input: o.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Pi = /* @__PURE__ */ f("$ZodCheckStartsWith", (e, t) => {
  V.init(e, t);
  let n = new RegExp(`^${ue(t.prefix)}.*`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.startsWith(t.prefix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: t.prefix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
}), Li = /* @__PURE__ */ f("$ZodCheckEndsWith", (e, t) => {
  V.init(e, t);
  let n = new RegExp(`.*${ue(t.suffix)}$`);
  t.pattern ?? (t.pattern = n), e._zod.check = (r) => {
    r.value.endsWith(t.suffix) || r.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: t.suffix,
      input: r.value,
      inst: e,
      continue: !t.abort
    });
  };
});
var Di = /* @__PURE__ */ f("$ZodCheckOverwrite", (e, t) => {
  V.init(e, t), e._zod.check = (n) => {
    n.value = t.tx(n.value);
  };
});

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/doc.js
var zt = class {
  constructor(t = [], n = {}) {
    this.content = [], this.indent = 0, this.args = t, this.closed = n;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(t) {
    this.indent += 1;
    try {
      t(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(t) {
    if (typeof t == "function") {
      t(this, { execution: "sync" }), t(this, { execution: "async" });
      return;
    }
    let r = t.split(`
`).filter((s) => s), o = Math.min(...r.map((s) => s.length - s.trimStart().length)), i = r.map((s) => s.slice(o)).map((s) => " ".repeat(this.indent * 2) + s);
    for (let s of i)
      this.content.push(s);
  }
  compile() {
    let t = Function, n = this?.content ?? [""];
    return new t(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${n.join(`
`)}
};`)(...Object.values(this.closed));
  }
};

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/versions.js
var Zi = {
  major: 4,
  minor: 6,
  patch: 6
};

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/schemas.js
var k = /* @__PURE__ */ f("$ZodType", (e, t) => {
  var n;
  e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Zi;
  let r = e._zod.def.checks, o = e._zod.traits.has("$ZodCheck") ? [e, ...r ?? []] : r?.length ? [...r] : [];
  for (let i of o)
    for (let s of i._zod.onattach)
      s(e);
  if (o.length === 0)
    (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    });
  else {
    let i = (a, c, l) => {
      if (a.memo)
        return a;
      let u = te(a), d;
      for (let m of c) {
        if (m._zod.def.when) {
          if ($n(a) || !m._zod.def.when(a))
            continue;
        } else if (u)
          continue;
        let g = a.issues.length, y = m._zod.check(a);
        if (y instanceof Promise && l?.async === !1)
          throw new re();
        if (d || y instanceof Promise)
          d = (d ?? Promise.resolve()).then(async () => {
            await y, a.issues.length !== g && (Fe(a.issues, g, e), u || (u = te(a, g)));
          });
        else {
          if (a.issues.length === g)
            continue;
          Fe(a.issues, g, e), u || (u = te(a, g));
        }
      }
      return d ? d.then(() => a) : a;
    }, s = (a, c, l) => {
      if (te(a))
        return a.aborted = !0, a;
      let u = i(c, o, l);
      if (u instanceof Promise) {
        if (l.async === !1)
          throw new re();
        return u.then((d) => e._zod.parse(d, l));
      }
      return e._zod.parse(u, l);
    };
    e._zod.run = (a, c) => {
      if (c.skipChecks)
        return e._zod.parse(a, c);
      if (c.direction === "backward") {
        let u = e._zod.parse({ value: a.value, issues: [] }, { ...c, skipChecks: !0 });
        return u instanceof Promise ? u.then((d) => s(d, a, c)) : s(u, a, c);
      }
      let l = e._zod.parse(a, c);
      if (l instanceof Promise) {
        if (c.async === !1)
          throw new re();
        return l.then((u) => i(u, o, c));
      }
      return i(l, o, c);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return yt(this, "~standard", Wn(this));
  },
  set "~standard"(e) {
    ye(this, "~standard", e);
  }
}), qi = (e, t) => e.issues.length ? { issues: e.issues.map((n) => ne(n, t, H())) } : { value: e.value };
async function Gl(e, t) {
  let n = { async: !0 };
  return qi(await e._zod.run({ value: t, issues: [] }, n), n);
}
function Wn(e) {
  return {
    validate: (t) => {
      let n = { async: !1 };
      try {
        let r = e._zod.run({ value: t, issues: [] }, n);
        if (!(r instanceof Promise))
          return qi(r, n);
      } catch {
      }
      return Gl(e, t);
    },
    vendor: "zod",
    version: 1
  };
}
var It = /* @__PURE__ */ f("$ZodString", (e, t) => {
  k.init(e, t), e._zod.pattern = t.pattern ?? _i, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = String(n.value);
      } catch {
      }
    return typeof n.value == "string" || n.issues.push({
      expected: "string",
      code: "invalid_type",
      input: n.value,
      inst: e
    }), n;
  };
}), $ = /* @__PURE__ */ f("$ZodStringFormat", (e, t) => {
  Ge.init(e, t), It.init(e, t);
}), Hi = /* @__PURE__ */ f("$ZodGUID", (e, t) => {
  t.pattern ?? (t.pattern = si), $.init(e, t);
}), Xi = /* @__PURE__ */ f("$ZodUUID", (e, t) => {
  if (t.version) {
    let r = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    }[t.version];
    if (r === void 0)
      throw new Error(`Invalid UUID version: "${t.version}"`);
    t.pattern ?? (t.pattern = Bn(r));
  } else
    t.pattern ?? (t.pattern = Bn());
  $.init(e, t);
}), Qi = /* @__PURE__ */ f("$ZodEmail", (e, t) => {
  t.pattern ?? (t.pattern = ai), $.init(e, t);
}), es = 1, St = 2;
function ts(e) {
  try {
    return typeof URL < "u" && typeof URL.canParse == "function" ? URL.canParse(e) : (new URL(e), !0);
  } catch {
    return !1;
  }
}
function Kl(e, t) {
  return !("normalize" in t) && !("hostname" in t) && !("protocol" in t) ? ts(e) || St : Wl(e, t);
}
function Wl(e, t) {
  if (!t.normalize && t.protocol?.source === gi.source && !/^https?:\/\//i.test(e))
    return es;
  try {
    if (typeof URL < "u") {
      let n = URL;
      if (typeof n.parse == "function")
        return n.parse(e) ?? St;
    }
    return new URL(e);
  } catch {
    return St;
  }
}
var Yl = /[\t\n\r]/g;
function ji(e) {
  return e.replace(Yl, "");
}
function ql(e, t) {
  return t.lastIndex = 0, t.test(e.hostname);
}
function Hl(e, t) {
  return t.lastIndex = 0, t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol);
}
var ns = /* @__PURE__ */ f("$ZodURL", (e, t) => {
  $.init(e, t), e._zod.check = (n) => {
    try {
      let r = n.value.trim(), o = Kl(r, t);
      if (o === es) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === St) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
        return;
      }
      if (o === !0) {
        n.value = ji(r);
        return;
      }
      t.hostname && !ql(o, t.hostname) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid hostname",
        pattern: t.hostname.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), t.protocol && !Hl(o, t.protocol) && n.issues.push({
        code: "invalid_format",
        format: "url",
        note: "Invalid protocol",
        pattern: t.protocol.source,
        input: n.value,
        inst: e,
        continue: !t.abort
      }), n.value = t.normalize ? o.href : ji(r);
      return;
    } catch {
      n.issues.push({
        code: "invalid_format",
        format: "url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    }
  };
}), rs = /* @__PURE__ */ f("$ZodEmoji", (e, t) => {
  t.pattern ?? (t.pattern = ci()), $.init(e, t);
}), os = /* @__PURE__ */ f("$ZodNanoID", (e, t) => {
  if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
    throw new Error(`Invalid nanoid length: ${t.length}`);
  t.pattern ?? (t.pattern = t.length === void 0 ? ri : oi(t.length)), $.init(e, t);
}), is = /* @__PURE__ */ f("$ZodCUID", (e, t) => {
  t.pattern ?? (t.pattern = Xo), $.init(e, t);
}), ss = /* @__PURE__ */ f("$ZodCUID2", (e, t) => {
  t.pattern ?? (t.pattern = Qo), $.init(e, t);
}), as = /* @__PURE__ */ f("$ZodULID", (e, t) => {
  t.pattern ?? (t.pattern = ei), $.init(e, t);
}), cs = /* @__PURE__ */ f("$ZodXID", (e, t) => {
  t.pattern ?? (t.pattern = ti), $.init(e, t);
}), us = /* @__PURE__ */ f("$ZodKSUID", (e, t) => {
  t.pattern ?? (t.pattern = ni), $.init(e, t);
}), ls = /* @__PURE__ */ f("$ZodISODateTime", (e, t) => {
  t.pattern ?? (t.pattern = Ti(t)), $.init(e, t);
}), ps = /* @__PURE__ */ f("$ZodISODate", (e, t) => {
  t.pattern ?? (t.pattern = bi), $.init(e, t);
}), ds = /* @__PURE__ */ f("$ZodISOTime", (e, t) => {
  t.pattern ?? (t.pattern = xi(t)), $.init(e, t);
}), fs = /* @__PURE__ */ f("$ZodISODuration", (e, t) => {
  t.pattern ?? (t.pattern = ii), $.init(e, t);
}), ms = /* @__PURE__ */ f("$ZodIPv4", (e, t) => {
  t.pattern ?? (t.pattern = ui), $.init(e, t);
}), Xl = /^[0-9a-fA-F:.]+$/;
function gs(e) {
  return Xl.test(e) ? ts(`http://[${e}]`) : !1;
}
var ys = /* @__PURE__ */ f("$ZodIPv6", (e, t) => {
  t.pattern ?? (t.pattern = li), $.init(e, t), e._zod.check = (n) => {
    gs(n.value) || n.issues.push({
      code: "invalid_format",
      format: "ipv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
var hs = /* @__PURE__ */ f("$ZodCIDRv4", (e, t) => {
  t.pattern ?? (t.pattern = pi), $.init(e, t);
});
function Ql(e) {
  let t = e.split("/");
  if (t.length !== 2)
    return !1;
  let [n, r] = t;
  if (!r)
    return !1;
  let o = Number(r);
  return `${o}` !== r || o < 0 || o > 128 ? !1 : gs(n);
}
var bs = /* @__PURE__ */ f("$ZodCIDRv6", (e, t) => {
  t.pattern ?? (t.pattern = di), $.init(e, t), e._zod.check = (n) => {
    Ql(n.value) || n.issues.push({
      code: "invalid_format",
      format: "cidrv6",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
function xs(e) {
  if (e === "")
    return !0;
  if (/\s/.test(e) || e.length % 4 !== 0)
    return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
var Yn = /^[0-9a-zA-Z+/]*={0,2}$/, Ts = /* @__PURE__ */ f("$ZodBase64", (e, t) => {
  t.pattern ?? (t.pattern = Yn), $.init(e, t), e._zod.check = (n) => {
    xs(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), kt = /^[A-Za-z0-9_-]*$/;
function ep(e) {
  if (!kt.test(e))
    return !1;
  let t = e.replace(/[-_]/g, (r) => r === "-" ? "+" : "/"), n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return xs(n);
}
var _s = /* @__PURE__ */ f("$ZodBase64URL", (e, t) => {
  t.pattern ?? (t.pattern = kt), $.init(e, t), e._zod.check = (n) => {
    ep(n.value) || n.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
}), ws = /* @__PURE__ */ f("$ZodE164", (e, t) => {
  t.pattern ?? (t.pattern = yi), $.init(e, t);
});
function tp(e, t = null) {
  try {
    let n = e.split(".");
    if (n.length !== 3)
      return !1;
    let [r] = n;
    if (!r)
      return !1;
    let o = JSON.parse(atob(r));
    return !("typ" in o && o?.typ !== "JWT" || !o.alg || t && (!("alg" in o) || o.alg !== t));
  } catch {
    return !1;
  }
}
var zs = /* @__PURE__ */ f("$ZodJWT", (e, t) => {
  $.init(e, t), e._zod.check = (n) => {
    tp(n.value, t.alg) || n.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: n.value,
      inst: e,
      continue: !t.abort
    });
  };
});
var qn = /* @__PURE__ */ f("$ZodNumber", (e, t) => {
  k.init(e, t), e._zod.pattern = Ue, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = Number(n.value);
      } catch {
      }
    let o = n.value;
    if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
      return n;
    let i = typeof o == "number" ? Number.isNaN(o) ? "NaN" : Number.isFinite(o) ? void 0 : String(o) : void 0;
    return n.issues.push({
      expected: "number",
      code: "invalid_type",
      input: o,
      inst: e,
      ...i ? { received: i } : {}
    }), n;
  };
}), vs = /* @__PURE__ */ f("$ZodNumberFormat", (e, t) => {
  Ii.init(e, t), qn.init(e, t);
}), Ss = /* @__PURE__ */ f("$ZodBoolean", (e, t) => {
  k.init(e, t), e._zod.pattern = wi, e._zod.parse = (n, r) => {
    if (t.coerce)
      try {
        n.value = !!n.value;
      } catch {
      }
    let o = n.value;
    return typeof o == "boolean" || n.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input: o,
      inst: e
    }), n;
  };
});
var Es = /* @__PURE__ */ f("$ZodNull", (e, t) => {
  k.init(e, t), e._zod.pattern = zi, e._zod.values = /* @__PURE__ */ new Set([null]), e._zod.parse = (n, r) => {
    let o = n.value;
    return o === null || n.issues.push({
      expected: "null",
      code: "invalid_type",
      input: o,
      inst: e
    }), n;
  };
}), Is = /* @__PURE__ */ f("$ZodAny", (e, t) => {
  k.init(e, t), e._zod.parse = (n) => n;
}), ks = /* @__PURE__ */ f("$ZodUnknown", (e, t) => {
  k.init(e, t), e._zod.parse = (n) => n;
}), Cs = /* @__PURE__ */ f("$ZodNever", (e, t) => {
  k.init(e, t), e._zod.parse = (n, r) => (n.issues.push({
    expected: "never",
    code: "invalid_type",
    input: n.value,
    inst: e
  }), n);
});
function np(e, t) {
  let n = gt(e._zod.def.checks);
  if (!n.length)
    return;
  let r = Math.min(...n.map((i) => i[0])), o = e._zod.parse;
  e._zod.parse = (i, s) => {
    let a = t(i.value);
    if (a > r && !s?.skipChecks && s?.direction !== "backward") {
      for (let [c, l] of gt(e._zod.def.checks))
        if (a > c && l._zod.def.when(i)) {
          let u = i.issues.length;
          return l._zod.check(i), i.issues[u].continue = !1, Fe(i.issues, u, e), i;
        }
    }
    return o(i, s);
  };
}
var rp = (e) => Array.isArray(e) ? e.length : -1;
function Fi(e, t, n) {
  e.issues.length && t.issues.push(...le(n, e.issues)), t.value[n] = e.value;
}
var As = /* @__PURE__ */ f("$ZodArray", (e, t) => {
  k.init(e, t);
  let n = W.memoizer;
  n?.attach(e), e._zod.parse = (r, o) => {
    let i = r.value;
    if (!Array.isArray(i))
      return r.issues.push({
        expected: "array",
        code: "invalid_type",
        input: i,
        inst: e
      }), r;
    r.value = n ? n.alloc(e, r, Array(i.length), o) : Array(i.length);
    let s = [], a = o?.abortEarly;
    for (let c = 0; c < i.length; c++) {
      let l = i[c], u = t.element._zod.run({
        value: l,
        issues: []
      }, o);
      if (u instanceof Promise)
        s.push(u.then((d) => Fi(d, r, c)));
      else if (Fi(u, r, c), a && u.issues.length !== 0 && te(u))
        break;
    }
    return s.length ? Promise.all(s).then(() => r) : r;
  }, np(e, rp);
});
function Et(e, t, n, r, o, i) {
  let s = n in r, a = i === "optional";
  if (!(!s && a && o === "optional")) {
    if (e.issues.length) {
      if (o !== void 0 && a && !s)
        return;
      t.issues.push(...le(n, e.issues));
    }
    if (!s && o === void 0) {
      e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [n]
      });
      return;
    }
    e.value === void 0 ? (s || o === "defaulted" && !a) && (t.value[n] = void 0) : t.value[n] = e.value;
  }
}
var op = [];
function Os(e) {
  let t = Object.keys(e.shape), n = Object.getOwnPropertySymbols(e.shape), r = n.length ? n : op, o = r.length ? [...t, ...r] : t;
  for (let s of o)
    if (!e.shape?.[s]?._zod?.traits?.has("$ZodType"))
      throw new Error(`Invalid element at key "${String(s)}": expected a Zod schema`);
  let i = Rn(e.shape);
  return {
    ...e,
    allKeys: o,
    symbolKeys: r,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(i)
  };
}
function Rs(e, t, n, r, o, i, s) {
  let a = [], c = o.keySet, l = o.catchall._zod, u = l.def.type, d = l.optin, m = l.optout, g = 0;
  for (let y in t) {
    if (s && n.issues.length !== g) {
      if (te(n, g))
        break;
      g = n.issues.length;
    }
    if (c.has(y))
      continue;
    if (y === "__proto__") {
      u === "never" && a.push(y);
      continue;
    }
    if (u === "never") {
      a.push(y);
      continue;
    }
    let x = l.run({ value: t[y], issues: [] }, r);
    x instanceof Promise ? e.push(x.then((T) => Et(T, n, y, t, d, m))) : Et(x, n, y, t, d, m);
  }
  return a.length && n.issues.push({
    code: "unrecognized_keys",
    keys: a,
    input: t,
    inst: i,
    // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
    continue: !0
  }), e.length ? Promise.all(e).then(() => n) : n;
}
var ip = /* @__PURE__ */ f("$ZodObject", (e, t) => {
  k.init(e, t);
  let n = Object.getOwnPropertyDescriptor(t, "shape"), r = n?.get ? n.get.raw : t.shape ?? {};
  if (r) {
    let l = () => {
      let u = { ...r };
      return Object.defineProperty(t, "shape", { value: u }), l.raw = u, u;
    };
    l.raw = r, Object.defineProperty(t, "shape", { get: l });
  }
  let o = ke(() => Os(t));
  S(e, "propValues", (l) => {
    let u = l.def.shape, d = {};
    for (let m in u) {
      let g = u[m]._zod;
      if (g.values) {
        Object.prototype.hasOwnProperty.call(d, m) || K(d, m, /* @__PURE__ */ new Set());
        for (let y of g.values)
          d[m].add(y);
        g.optin !== void 0 && d[m].add(void 0);
      }
    }
    return d;
  });
  let i = Te, s = t.catchall, a, c = W.memoizer;
  c?.attach(e), e._zod.parse = (l, u) => {
    a ?? (a = o.value);
    let d = l.value;
    if (!i(d))
      return l.issues.push({
        expected: "object",
        code: "invalid_type",
        input: d,
        inst: e
      }), l;
    l.value = c ? c.alloc(e, l, {}, u) : {};
    let m = [], g = a.shape, y = u?.abortEarly, x = l.issues.length;
    for (let T of a.allKeys) {
      if (y && l.issues.length !== x) {
        if (te(l, x))
          break;
        x = l.issues.length;
      }
      if (T === "__proto__")
        continue;
      let I = g[T], J = I._zod.optin, me = I._zod.optout, Me = I._zod.run({ value: d[T], issues: [] }, u);
      Me instanceof Promise ? m.push(Me.then((M) => Et(M, l, T, d, J, me))) : Et(Me, l, T, d, J, me);
    }
    return s ? Rs(m, d, l, u, o.value, e, y === !0) : m.length ? Promise.all(m).then(() => l) : l;
  };
}), $s = /* @__PURE__ */ f("$ZodObjectJIT", (e, t) => {
  ip.init(e, t);
  let n = e._zod.parse, r = ke(() => Os(t)), o = W.memoizer, i = (g) => {
    let y = r.value, x = y.symbolKeys, T = new zt(["payload", "ctx"], { shape: g, inst: e, memo: o, syms: x }), I = (M) => `shape[${M}]._zod.run({ value: input[${M}], issues: [] }, ctx)`, J = (M, R) => `
          let ${M}_ab = false;
          for (let i = 0; i < ${M}.issues.length; i++) {
            const iss = ${M}.issues[i];
            iss.path = iss.path ? [${R}, ...iss.path] : [${R}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${M}_ab = true;
          }
          if (${M}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    T.write("const input = payload.value;");
    let me = /* @__PURE__ */ Object.create(null), Me = 0;
    for (let M of y.allKeys)
      me[M] = `key_${Me++}`;
    T.write(o ? "const newResult = memo.alloc(inst, payload, {}, ctx);" : "const newResult = {};");
    for (let M of y.allKeys) {
      if (M === "__proto__")
        continue;
      let R = me[M], oe = typeof M == "symbol" ? `syms[${x.indexOf(M)}]` : kn(M), gn = `${oe} in input`, wo = g[M], yn = wo?._zod?.optin, zo = yn !== void 0, Hu = wo?._zod?.optout === "optional";
      if (T.write(`const ${R} = ${I(oe)};`), zo && Hu) {
        let Xu = yn === "optional" ? `${R}_present` : `${R}.value !== undefined || ${R}_present`;
        T.write(`
        const ${R}_present = ${gn};
        if (!${R}.issues.length || ${R}_present) {
          if (${R}.issues.length) {${J(R, oe)}
          }

          if (${Xu}) {
            newResult[${oe}] = ${R}.value;
          }
        }

      `);
      } else zo ? (T.write(`
        if (${R}.issues.length) {${J(R, oe)}
        }
      `), yn === "defaulted" ? T.write(`newResult[${oe}] = ${R}.value;`) : T.write(`
        if (${R}.value !== undefined || ${gn}) {
          newResult[${oe}] = ${R}.value;
        }
      `)) : T.write(`
        const ${R}_present = ${gn};
        if (${R}.issues.length) {${J(R, oe)}
        }
        if (!${R}_present && !${R}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${oe}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${R}_present) {
          newResult[${oe}] = ${R}.value;
        }

      `);
    }
    return T.write("payload.value = newResult;"), T.write("return payload;"), T.compile();
  }, s, a = Te, c = !W.jitless, u = c && An.value, d = t.catchall, m;
  e._zod.parse = (g, y) => {
    m ?? (m = r.value);
    let x = g.value;
    return a(x) ? c && u && y?.async === !1 && y.jitless !== !0 ? (s || (s = i(t.shape)), g = s(g, y), d ? Rs([], x, g, y, m, e, y?.abortEarly === !0) : g) : n(g, y) : (g.issues.push({
      expected: "object",
      code: "invalid_type",
      input: x,
      inst: e
    }), g);
  };
});
function Bi(e, t, n, r) {
  for (let i of e)
    if (i.issues.length === 0)
      return t.value = i.value, t;
  let o = e.filter((i) => !te(i));
  return o.length === 1 ? (t.value = o[0].value, o[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map((i) => i.issues.map((s) => ne(s, r, H())))
  }), t);
}
var Hn = /* @__PURE__ */ f("$ZodUnion", (e, t) => {
  k.init(e, t), S(e, "optin", (r) => r.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : r.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0), S(e, "optout", (r) => r.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0), S(e, "values", (r) => {
    if (r.def.options.every((o) => o._zod.values))
      return new Set(r.def.options.flatMap((o) => Array.from(o._zod.values)));
  }), S(e, "pattern", (r) => {
    if (r.def.options.every((o) => o._zod.pattern)) {
      let o = r.def.options.map((i) => i._zod.pattern);
      return new RegExp(`^(${o.map((i) => Ze(i.source)).join("|")})$`);
    }
  });
  let n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, o) => {
    if (n)
      return n(r, o);
    let i = !1, s = [];
    for (let a of t.options) {
      let c = a._zod.run({
        value: r.value,
        issues: []
      }, o);
      if (c instanceof Promise)
        s.push(c), i = !0;
      else {
        if (c.issues.length === 0)
          return c;
        s.push(c);
      }
    }
    return i ? Promise.all(s).then((a) => Bi(a, r, e, o)) : Bi(s, r, e, o);
  };
});
function sp(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n of e.options) {
    let r = n._zod.propValues?.[e.discriminator];
    if (!r || r.size === 0)
      throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(n)}"`);
    for (let o of r)
      if (t.has(o)) {
        if (o !== void 0)
          throw new Error(`Duplicate discriminator value "${String(o)}"`);
        t.set(o, null);
      } else
        t.set(o, n);
  }
  return t;
}
var Ns = /* @__PURE__ */ f("$ZodDiscriminatedUnion", (e, t) => {
  t.inclusive = !1, Hn.init(e, t);
  let n = e._zod.parse;
  S(e, "propValues", (o) => {
    let i = {}, s = 0;
    for (let a of o.def.options) {
      let c = a._zod.propValues;
      if (!c || Object.keys(c).length === 0)
        throw new Error(`Invalid discriminated union option at index "${o.def.options.indexOf(a)}"`);
      c[o.def.discriminator]?.has(void 0) && s++;
      for (let [l, u] of Object.entries(c)) {
        Object.prototype.hasOwnProperty.call(i, l) || K(i, l, /* @__PURE__ */ new Set());
        for (let d of u)
          i[l].add(d);
      }
    }
    return !o.def.unionFallback && s > 1 && i[o.def.discriminator]?.delete(void 0), i;
  }), t.options.forEach((o, i) => {
    let s = Ce(o._zod.def);
    if (s && !Object.prototype.hasOwnProperty.call(s, t.discriminator))
      throw new Error(`Invalid discriminated union option at index "${i}"`);
  });
  let r = ke(() => sp(t));
  e._zod.parse = (o, i) => {
    let s = o.value;
    if (!Te(s))
      return o.issues.push({
        code: "invalid_type",
        expected: "object",
        input: s,
        inst: e
      }), o;
    let a = s?.[t.discriminator], c = r.value.get(a);
    return c && (a !== void 0 || i.direction !== "backward") ? c._zod.run(o, i) : t.unionFallback || i.direction === "backward" ? n(o, i) : (o.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: t.discriminator,
      options: Array.from(r.value.keys()).filter((l) => r.value.get(l) !== null),
      input: s,
      path: [t.discriminator],
      inst: e
    }), o);
  };
}), Ps = /* @__PURE__ */ f("$ZodIntersection", (e, t) => {
  k.init(e, t), e._zod.parse = (n, r) => {
    let o = n.value, i = t.left._zod.run({ value: o, issues: [] }, r), s = t.right._zod.run({ value: o, issues: [] }, r);
    return i instanceof Promise || s instanceof Promise ? Promise.all([i, s]).then(([c, l]) => Vi(n, c, l)) : Vi(n, i, s);
  };
});
function Kn(e, t) {
  if (e === t)
    return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (he(e) && he(t)) {
    let n = Object.keys(t), r = Object.keys(e).filter((i) => n.indexOf(i) !== -1), o = { ...e, ...t };
    Object.prototype.hasOwnProperty.call(o, "__proto__") && delete o.__proto__;
    for (let i of r) {
      if (i === "__proto__")
        continue;
      let s = Kn(e[i], t[i]);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [i, ...s.mergeErrorPath]
        };
      o[i] = s.data;
    }
    return { valid: !0, data: o };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length)
      return { valid: !1, mergeErrorPath: [] };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let o = e[r], i = t[r], s = Kn(o, i);
      if (!s.valid)
        return {
          valid: !1,
          mergeErrorPath: [r, ...s.mergeErrorPath]
        };
      n.push(s.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function Vi(e, t, n) {
  let r = /* @__PURE__ */ new Map(), o, i = /* @__PURE__ */ new Map(), s = (l, u) => {
    let d;
    if (l.code === "unrecognized_keys" && !l.path?.length)
      o ?? (o = l), d = l.keys;
    else if (l.code === "invalid_key" && l.origin === "record" && l.path?.length === 1) {
      let m = String(l.path[0]);
      i.has(m) || i.set(m, l), d = [m];
    } else
      return !1;
    for (let m of d)
      r.has(m) || r.set(m, {}), r.get(m)[u] = !0;
    return !0;
  };
  for (let l of t.issues)
    s(l, "l") || e.issues.push(l);
  for (let l of n.issues)
    s(l, "r") || e.issues.push(l);
  let a = [...r].filter(([, l]) => l.l && l.r).map(([l]) => l);
  if (a.length) {
    let l = o ? a.filter((u) => o.keys.includes(u)) : [];
    l.length && e.issues.push({ ...o, keys: l });
    for (let u of a)
      !l.includes(u) && i.has(u) && e.issues.push(i.get(u));
  }
  let c = Kn(t.value, n.value);
  if (!c.valid) {
    if (te(e))
      return e;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(c.mergeErrorPath)}`);
  }
  return e.value = c.data, e;
}
var Ls = /* @__PURE__ */ f("$ZodRecord", (e, t) => {
  k.init(e, t);
  let n = W.memoizer;
  n?.attach(e), e._zod.parse = (r, o) => {
    let i = r.value;
    if (!he(i))
      return r.issues.push({
        expected: "record",
        code: "invalid_type",
        input: i,
        inst: e
      }), r;
    let s = [], a = t.keyType._zod.values;
    if (a && !t.partial) {
      r.value = n ? n.alloc(e, r, {}, o) : {};
      let c = /* @__PURE__ */ new Set();
      for (let u of a)
        if (typeof u == "string" || typeof u == "number" || typeof u == "symbol") {
          if (c.add(typeof u == "number" ? u.toString() : u), u === "__proto__")
            continue;
          let d = t.keyType._zod.run({ value: u, issues: [] }, o);
          if (d instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          if (d.issues.length) {
            r.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: d.issues.map((y) => ne(y, o, H())),
              input: u,
              path: [u],
              inst: e
            });
            continue;
          }
          let m = d.value;
          if (m === "__proto__")
            continue;
          let g = t.valueType._zod.run({ value: i[u], issues: [] }, o);
          g instanceof Promise ? s.push(g.then((y) => {
            y.issues.length && r.issues.push(...le(u, y.issues)), r.value[m] = y.value;
          })) : (g.issues.length && r.issues.push(...le(u, g.issues)), r.value[m] = g.value);
        }
      let l;
      for (let u in i)
        if (!c.has(u))
          if (t.mode === "loose") {
            if (u === "__proto__")
              continue;
            r.value[u] = i[u];
          } else
            l = l ?? [], l.push(u);
      l && l.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: i,
        inst: e,
        keys: l,
        continue: !0
      });
    } else {
      r.value = n ? n.alloc(e, r, {}, o) : {};
      let c;
      for (let l of Reflect.ownKeys(i)) {
        if (l === "__proto__" || !Object.prototype.propertyIsEnumerable.call(i, l))
          continue;
        let u = t.keyType._zod.run({ value: l, issues: [] }, o);
        if (u instanceof Promise)
          throw new Error("Async schemas not supported in object keys currently");
        if (typeof l == "string" && Ue.test(l) && u.issues.length) {
          let y = t.keyType._zod.run({ value: Number(l), issues: [] }, o);
          if (y instanceof Promise)
            throw new Error("Async schemas not supported in object keys currently");
          y.issues.length === 0 && (u = y);
        }
        if (u.issues.length) {
          t.mode === "loose" ? r.value[l] = i[l] : a ? (c = c ?? [], c.push(l)) : r.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: u.issues.map((y) => ne(y, o, H())),
            input: l,
            path: [l],
            inst: e
          });
          continue;
        }
        let m = u.value;
        if (m === "__proto__")
          continue;
        let g = t.valueType._zod.run({ value: i[l], issues: [] }, o);
        g instanceof Promise ? s.push(g.then((y) => {
          y.issues.length && r.issues.push(...le(l, y.issues)), r.value[m] = y.value;
        })) : (g.issues.length && r.issues.push(...le(l, g.issues)), r.value[m] = g.value);
      }
      c && c.length > 0 && r.issues.push({
        code: "unrecognized_keys",
        input: i,
        inst: e,
        keys: c,
        continue: !0
      });
    }
    return s.length ? Promise.all(s).then(() => r) : r;
  };
});
var Ds = /* @__PURE__ */ f("$ZodEnum", (e, t) => {
  k.init(e, t);
  let n = Ee(t.entries), r = new Set(n);
  e._zod.values = r, S(e, "pattern", (o) => {
    let i = Ee(o.def.entries).filter((s) => On.has(typeof s));
    return new RegExp(i.length ? `^(${i.map((s) => ue(s.toString())).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (o, i) => {
    let s = o.value;
    return r.has(s) || o.issues.push({
      code: "invalid_value",
      values: n,
      input: s,
      inst: e
    }), o;
  };
}), Ms = /* @__PURE__ */ f("$ZodLiteral", (e, t) => {
  k.init(e, t);
  let n = new Set(t.values);
  e._zod.values = n, S(e, "pattern", (r) => {
    let o = r.def.values;
    return new RegExp(o.length ? `^(${o.map((i) => typeof i == "string" ? ue(i) : i ? ue(i.toString()) : String(i)).join("|")})$` : "^[^\\s\\S]$");
  }), e._zod.parse = (r, o) => {
    let i = r.value;
    return n.has(i) || r.issues.push({
      code: "invalid_value",
      values: t.values,
      input: i,
      inst: e
    }), r;
  };
});
var Zs = /* @__PURE__ */ f("$ZodTransform", (e, t) => {
  k.init(e, t), e._zod.optin = "optional", W.memoizer?.guard(e), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Oe(e.constructor.name);
    let o = t.transform(n.value, n);
    if (r.async)
      return (o instanceof Promise ? o : Promise.resolve(o)).then((s) => (n.value = s, n));
    if (o instanceof Promise)
      throw new re();
    return n.value = o, n;
  };
});
function Ui(e, t) {
  return e.value = t.issues.length ? void 0 : t.value, e;
}
var Xn = /* @__PURE__ */ f("$ZodOptional", (e, t) => {
  k.init(e, t), S(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), e._zod.optout = "optional", S(e, "values", (n) => {
    let r = n.def.innerType._zod.values;
    return r ? /* @__PURE__ */ new Set([...r, void 0]) : void 0;
  }), S(e, "pattern", (n) => {
    let r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${Ze(r.source)})?$`) : void 0;
  }), e._zod.parse = (n, r) => {
    if (n.value === void 0) {
      if (t.innerType._zod.optin !== "defaulted")
        return n;
      let o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
      return o instanceof Promise ? o.then((i) => Ui(n, i)) : Ui(n, o);
    }
    return t.innerType._zod.run(n, r);
  };
}), js = /* @__PURE__ */ f("$ZodExactOptional", (e, t) => {
  Xn.init(e, t), S(e, "values", (n) => n.def.innerType._zod.values), S(e, "pattern", (n) => n.def.innerType._zod.pattern), e._zod.parse = (n, r) => t.innerType._zod.run(n, r);
}), Fs = /* @__PURE__ */ f("$ZodNullable", (e, t) => {
  k.init(e, t), S(e, "optin", (n) => n.def.innerType._zod.optin), S(e, "optout", (n) => n.def.innerType._zod.optout), S(e, "pattern", (n) => {
    let r = n.def.innerType._zod.pattern;
    return r ? new RegExp(`^(${Ze(r.source)}|null)$`) : void 0;
  }), S(e, "values", (n) => n.def.innerType._zod.values ? /* @__PURE__ */ new Set([...n.def.innerType._zod.values, null]) : void 0), e._zod.parse = (n, r) => n.value === null ? n : t.innerType._zod.run(n, r);
}), Bs = /* @__PURE__ */ f("$ZodDefault", (e, t) => {
  k.init(e, t), e._zod.optin = "defaulted", S(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    if (n.value === void 0)
      return n.value = t.defaultValue, n;
    let o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => Ji(i, t)) : Ji(o, t);
  };
});
function Ji(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
var Vs = /* @__PURE__ */ f("$ZodPrefault", (e, t) => {
  k.init(e, t), e._zod.optin = "defaulted", S(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => (r.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, r));
}), Us = /* @__PURE__ */ f("$ZodNonOptional", (e, t) => {
  k.init(e, t), S(e, "values", (n) => {
    let r = n.def.innerType._zod.values;
    return r ? new Set([...r].filter((o) => o !== void 0)) : void 0;
  }), e._zod.parse = (n, r) => {
    let o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => Gi(i, e)) : Gi(o, e);
  };
});
function Gi(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function Ki(e, t, n, r) {
  return t.issues.length ? (e.value = n.catchValue({
    ...t,
    value: e.value,
    error: {
      issues: t.issues.map((o) => ne(o, r, H()))
    },
    input: e.value
  }), e) : (e.value = t.value, t.memo && (e.memo = !0), e);
}
var Js = /* @__PURE__ */ f("$ZodCatch", (e, t) => {
  k.init(e, t), S(e, "optin", (n) => n.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional"), S(e, "optout", (n) => n.def.innerType._zod.optout), S(e, "values", (n) => n.def.innerType._zod.values), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    let o = t.innerType._zod.run({ value: n.value, issues: [] }, r);
    return o instanceof Promise ? o.then((i) => Ki(n, i, t, r)) : Ki(n, o, t, r);
  };
});
var Gs = /* @__PURE__ */ f("$ZodPipe", (e, t) => {
  k.init(e, t), S(e, "values", (n) => n.def.in._zod.values), S(e, "optin", (n) => n.def.in._zod.optin), S(e, "optout", (n) => n.def.out._zod.optout), S(e, "propValues", (n) => n.def.in._zod.propValues), e._zod.parse = (n, r) => {
    if (r.direction === "backward") {
      let i = t.out._zod.run(n, r);
      return i instanceof Promise ? i.then((s) => vt(s, t.in, r)) : vt(i, t.in, r);
    }
    let o = t.in._zod.run(n, r);
    return o instanceof Promise ? o.then((i) => vt(i, t.out, r)) : vt(o, t.out, r);
  };
});
function vt(e, t, n) {
  return e.issues.some((r) => r.code !== "unrecognized_keys") ? (e.aborted = !0, e) : t._zod.run({ value: e.value, issues: e.issues }, n);
}
var Ks = /* @__PURE__ */ f("$ZodReadonly", (e, t) => {
  k.init(e, t), S(e, "propValues", (n) => n.def.innerType._zod.propValues), S(e, "values", (n) => n.def.innerType._zod.values), S(e, "optin", (n) => n.def.innerType?._zod?.optin), S(e, "optout", (n) => n.def.innerType?._zod?.optout), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      return t.innerType._zod.run(n, r);
    let o = t.innerType._zod.run(n, r);
    return o instanceof Promise ? o.then(Wi) : Wi(o);
  };
});
function Wi(e) {
  return e.memo || (e.value = Object.freeze(e.value)), e;
}
var Ws = /* @__PURE__ */ f("$ZodLazy", (e, t) => {
  k.init(e, t), In(e._zod, "innerType", () => {
    let n = t;
    return n._cachedInner || (n._cachedInner = t.getter()), n._cachedInner;
  }), S(e, "pattern", (n) => n.innerType?._zod?.pattern), S(e, "propValues", (n) => n.innerType?._zod?.propValues), S(e, "optin", (n) => n.innerType?._zod?.optin ?? void 0), S(e, "optout", (n) => n.innerType?._zod?.optout ?? void 0), e._zod.parse = (n, r) => e._zod.innerType._zod.run(n, r);
}), Ys = /* @__PURE__ */ f("$ZodCustom", (e, t) => {
  V.init(e, t), k.init(e, t), e._zod.parse = (n, r) => n, e._zod.check = (n) => {
    let r = n.value, o = t.fn(r);
    if (o instanceof Promise)
      return o.then((i) => Yi(i, n, r, e));
    Yi(o, n, r, e);
  };
});
function Yi(e, t, n, r) {
  if (!e) {
    let o = {
      code: "custom",
      input: n,
      inst: r,
      // incorporates params.error into issue reporting
      path: [...r._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !r._zod.def.abort
      // params: inst._zod.def.params,
    };
    r._zod.def.params && (o.params = r._zod.def.params), t.issues.push(Ae(o));
  }
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/memoizer.js
var er = class extends Error {
  constructor() {
    super("Cannot parse a reference cycle that closes through a transform"), this.name = "ZodCyclicError";
  }
}, tr = "~memo", qs = [];
function Hs(e) {
  return e !== null && typeof e == "object";
}
function Qn(e) {
  return e.map((t) => t.path ? { ...t, path: t.path.slice() } : { ...t });
}
var Xs = /* @__PURE__ */ new WeakMap(), Ke = 0, Ot = 1, We = 2;
function Rt(e, t, n) {
  let r = Xs.get(e);
  if (r !== void 0)
    return r ? We : Ke;
  if (t.has(e))
    return We;
  t.add(e);
  let o = Ke, i = (u) => {
    if (o !== We && u?._zod) {
      let d = Rt(u, t, n);
      d > o && (o = d);
    }
  }, s = (u, d) => {
    let m = Ke;
    for (let g of Reflect.ownKeys(u)) {
      let y = Object.getOwnPropertyDescriptor(u, g);
      if (d && !y.enumerable)
        continue;
      let x = y.get ? Ot : y.value?._zod ? Rt(y.value, t, n) : Ke;
      x > m && (m = x);
    }
    return m;
  }, a = (u) => {
    u > o && (o = u);
  }, c = e._zod.def, l = c.type;
  switch (l) {
    case "object": {
      let u = Ce(c);
      a(u ? s(u, !0) : Ot), i(c.catchall);
      break;
    }
    case "array":
      i(c.element);
      break;
    case "tuple":
      for (let u of c.items)
        i(u);
      i(c.rest);
      break;
    case "record":
    case "map":
      i(c.keyType), i(c.valueType);
      break;
    case "set":
      i(c.valueType);
      break;
    case "union":
      for (let u of c.options)
        i(u);
      break;
    case "intersection":
      i(c.left), i(c.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      i(c.innerType);
      break;
    case "pipe":
      i(c.in), i(c.out);
      break;
    case "function":
      i(c.input), i(c.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      let u = c._cachedInner ?? (n ? e._zod.innerType : void 0);
      a(u ? Rt(u, t, !1) : Ot);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default:
      for (let u in c) {
        let d = Object.getOwnPropertyDescriptor(c, u);
        if (!d || d.get)
          continue;
        let m = d.value;
        if (!(!m || typeof m != "object")) {
          if (m._zod)
            i(m);
          else if (Array.isArray(m))
            for (let g of m)
              i(g);
        }
      }
  }
  return t.delete(e), ap(e, o);
}
function ap(e, t) {
  return t !== Ot && Xs.set(e, t === We), t;
}
function cp(e, t) {
  let n = e.buckets.get(t);
  return n || (n = /* @__PURE__ */ new WeakMap(), e.buckets.set(t, n)), n;
}
var Ct, At = [], up = {
  alloc(e, t, n) {
    let r = Ct;
    if (!r)
      return n;
    Ct = void 0;
    let o = { value: n, issues: null };
    return r.set(t.value, o), At.push(o), n;
  },
  guard(e) {
    var t;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      let n = e._zod.parse, r = (o, i) => {
        if (i.direction !== "backward" && lp(i, o.value))
          throw new er();
        return n(o, i);
      };
      e._zod.parse = r, e._zod.run === n && (e._zod.run = r);
    });
  },
  attach(e) {
    var t;
    let n, r = !1, o, i;
    (t = e._zod).deferred ?? (t.deferred = []), e._zod.deferred.push(() => {
      let s = e._zod.parse, a = (c, l) => {
        if (n === void 0) {
          let I = Rt(e, /* @__PURE__ */ new Set(), !1);
          if (I === Ke)
            return e._zod.parse = s, e._zod.run === a && (e._zod.run = s), s(c, l);
          I === We || r ? n = !0 : r = !0;
        }
        let u = c.value;
        if (!Hs(u))
          return s(c, l);
        let d = l[tr];
        d || (d = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 }, l[tr] = d);
        let m;
        o === l ? m = i : (m = cp(d, e), o = l, i = m);
        let g = m.get(u);
        if (g)
          return c.value = g.value, g.issues ? g.issues.length && c.issues.push(...Qn(g.issues)) : (c.memo = !0, d.backEdges ?? (d.backEdges = /* @__PURE__ */ new WeakSet()), d.backEdges.add(g.value)), c;
        Ct = m;
        let y = At.length, x = s(c, l);
        Ct = void 0;
        let T = At.length > y ? At.pop() : void 0;
        return x instanceof Promise ? x.then((I) => (T && (T.issues = I.issues.length ? Qn(I.issues) : qs), I)) : (T && (T.issues = x.issues.length ? Qn(x.issues) : qs), x);
      };
      e._zod.parse = a, e._zod.run === s && (e._zod.run = a);
    });
  }
};
function Qs() {
  return up;
}
function lp(e, t) {
  let n = e[tr]?.backEdges;
  return n !== void 0 && Hs(t) && n.has(t);
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/locales/en.js
var pp = () => {
  let e = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function t(i) {
    return e[i] ?? null;
  }
  let n = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  }, r = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function o(i, s) {
    return i === "number" && typeof s == "number" && !Number.isFinite(s) ? String(s) : r[i] ?? i;
  }
  return (i) => {
    switch (i.code) {
      case "invalid_type": {
        let s = o(i.expected), a = Nn(i.input), c = o(a, i.input);
        return `Invalid input: expected ${s}, received ${c}`;
      }
      case "invalid_value":
        return i.values.length === 1 ? `Invalid input: expected ${dt(i.values[0])}` : `Invalid option: expected one of ${lt(i.values, "|")}`;
      case "too_big": {
        let s = i.exact ? "exactly " : i.inclusive ? "<=" : "<", a = t(i.origin);
        return a ? `Too big: expected ${i.origin ?? "value"} to have ${s}${i.maximum.toString()} ${a.unit ?? "elements"}` : `Too big: expected ${i.origin ?? "value"} to be ${s}${i.maximum.toString()}`;
      }
      case "too_small": {
        let s = i.exact ? "exactly " : i.inclusive ? ">=" : ">", a = t(i.origin);
        return a ? `Too small: expected ${i.origin} to have ${s}${i.minimum.toString()} ${a.unit}` : `Too small: expected ${i.origin} to be ${s}${i.minimum.toString()}`;
      }
      case "invalid_format": {
        let s = i;
        return s.format === "starts_with" ? `Invalid string: must start with "${s.prefix}"` : s.format === "ends_with" ? `Invalid string: must end with "${s.suffix}"` : s.format === "includes" ? `Invalid string: must include "${s.includes}"` : s.format === "regex" ? `Invalid string: must match pattern ${s.pattern}` : `Invalid ${n[s.format] ?? i.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${i.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${i.keys.length > 1 ? "s" : ""}: ${lt(i.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${i.origin}`;
      case "invalid_union":
        return i.options && Array.isArray(i.options) && i.options.length > 0 ? `Invalid discriminator value. Expected ${i.options.map((a) => `'${a}'`).join(" | ")}` : i.inclusive === !1 ? "Invalid input: more than one option matched" : "Invalid input";
      case "invalid_element":
        return `Invalid value in ${i.origin}`;
      default:
        return "Invalid input";
    }
  };
};
function ea() {
  return {
    localeError: pp()
  };
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/registries.js
var ta;
var nr = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map();
  }
  add(t, ...n) {
    let r = n[0];
    return this._map.set(t, r), r && typeof r == "object" && "id" in r && this._idmap.set(r.id, t), this;
  }
  clear() {
    return this._map = /* @__PURE__ */ new WeakMap(), this._idmap = /* @__PURE__ */ new Map(), this;
  }
  remove(t) {
    let n = this._map.get(t);
    return n && typeof n == "object" && "id" in n && this._idmap.delete(n.id), this._map.delete(t), this;
  }
  get(t) {
    let n = t._zod.parent;
    if (n) {
      let r = { ...this.get(n) ?? {} };
      delete r.id;
      let o = { ...r, ...this._map.get(t) };
      return Object.keys(o).length ? o : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
};
function dp() {
  return new nr();
}
(ta = globalThis).__zod_globalRegistry ?? (ta.__zod_globalRegistry = dp());
var _e = globalThis.__zod_globalRegistry;

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/api.js
function na(e) {
  return e.checks && (e.checks = [...e.checks]), e;
}
// @__NO_SIDE_EFFECTS__
function ra(e, t) {
  return new e(na({ type: "string", ..._(t) }));
}
// @__NO_SIDE_EFFECTS__
function oa(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ia(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function sa(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function aa(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ca(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ua(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function la(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function pa(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function da(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function fa(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ma(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ga(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ya(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ha(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ba(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function xa(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ta(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function _a(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function wa(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function za(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function va(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Sa(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ea(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ia(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function ka(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ca(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Aa(e, t) {
  return new e(na({ type: "number", checks: [], ..._(t) }));
}
// @__NO_SIDE_EFFECTS__
function Oa(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Ra(e, t) {
  return new e({
    type: "boolean",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $a(e, t) {
  return new e({
    type: "null",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function Na(e) {
  return new e({
    type: "any"
  });
}
// @__NO_SIDE_EFFECTS__
function Pa(e) {
  return new e({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function La(e, t) {
  return new e({
    type: "never",
    ..._(t)
  });
}
// @__NO_SIDE_EFFECTS__
function $t(e, t) {
  return new Jn({
    check: "less_than",
    ..._(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function Ye(e, t) {
  return new Jn({
    check: "less_than",
    ..._(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Nt(e, t) {
  return new Gn({
    check: "greater_than",
    ..._(t),
    value: e,
    inclusive: !1
  });
}
// @__NO_SIDE_EFFECTS__
function qe(e, t) {
  return new Gn({
    check: "greater_than",
    ..._(t),
    value: e,
    inclusive: !0
  });
}
// @__NO_SIDE_EFFECTS__
function Pt(e, t) {
  return new Ei({
    check: "multiple_of",
    ..._(t),
    value: e
  });
}
// @__NO_SIDE_EFFECTS__
function Lt(e, t) {
  return new ki({
    check: "max_length",
    ..._(t),
    maximum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Re(e, t) {
  return new Ci({
    check: "min_length",
    ..._(t),
    minimum: e
  });
}
// @__NO_SIDE_EFFECTS__
function Dt(e, t) {
  return new Ai({
    check: "length_equals",
    ..._(t),
    length: e
  });
}
// @__NO_SIDE_EFFECTS__
function rr(e, t) {
  return new Oi({
    check: "string_format",
    format: "regex",
    ..._(t),
    pattern: e
  });
}
// @__NO_SIDE_EFFECTS__
function or(e) {
  return new Ri({
    check: "string_format",
    format: "lowercase",
    ..._(e)
  });
}
// @__NO_SIDE_EFFECTS__
function ir(e) {
  return new $i({
    check: "string_format",
    format: "uppercase",
    ..._(e)
  });
}
// @__NO_SIDE_EFFECTS__
function sr(e, t) {
  return new Ni({
    check: "string_format",
    format: "includes",
    ..._(t),
    includes: e
  });
}
// @__NO_SIDE_EFFECTS__
function ar(e, t) {
  return new Pi({
    check: "string_format",
    format: "starts_with",
    ..._(t),
    prefix: e
  });
}
// @__NO_SIDE_EFFECTS__
function cr(e, t) {
  return new Li({
    check: "string_format",
    format: "ends_with",
    ..._(t),
    suffix: e
  });
}
// @__NO_SIDE_EFFECTS__
function be(e) {
  return new Di({
    check: "overwrite",
    tx: e
  });
}
// @__NO_SIDE_EFFECTS__
function ur(e) {
  return /* @__PURE__ */ be((t) => t.normalize(e));
}
// @__NO_SIDE_EFFECTS__
function lr() {
  return /* @__PURE__ */ be((e) => e.trim());
}
// @__NO_SIDE_EFFECTS__
function pr() {
  return /* @__PURE__ */ be((e) => e.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function dr() {
  return /* @__PURE__ */ be((e) => e.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function fr() {
  return /* @__PURE__ */ be((e) => Cn(e));
}
// @__NO_SIDE_EFFECTS__
function Da(e, t, n) {
  return new e({
    type: "array",
    element: t,
    // get element() {
    //   return element;
    // },
    ..._(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Ma(e, t, n) {
  return new e({
    type: "custom",
    check: "custom",
    fn: t,
    ..._(n)
  });
}
// @__NO_SIDE_EFFECTS__
function Za(e, t) {
  let n = /* @__PURE__ */ fp((r) => (r.addIssue = (o) => {
    if (typeof o == "string")
      r.issues.push(Ae(o, r.value, n._zod.def));
    else {
      let i = o;
      i.fatal && (i.continue = !1), i.code ?? (i.code = "custom"), "input" in i || (i.input = r.value), i.inst ?? (i.inst = n), i.continue ?? (i.continue = !n._zod.def.abort), r.issues.push(Ae(i));
    }
  }, e(r.value, r)), t);
  return n;
}
// @__NO_SIDE_EFFECTS__
function fp(e, t) {
  let n = new V({
    check: "custom",
    ..._(t)
  });
  return n._zod.check = e, n;
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/to-json-schema.js
function He(e, ...t) {
  for (let n of t)
    for (let r of Reflect.ownKeys(n))
      Object.prototype.propertyIsEnumerable.call(n, r) && K(e, r, n[r]);
  return e;
}
function Qe(e) {
  let t = e?.target ?? "draft-2020-12";
  return t === "draft-4" && (t = "draft-04"), t === "draft-7" && (t = "draft-07"), {
    processors: e.processors ?? {},
    metadataRegistry: e?.metadata ?? _e,
    target: t,
    unrepresentable: e?.unrepresentable ?? "throw",
    override: e?.override ?? (() => {
    }),
    io: e?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: e?.cycles ?? "ref",
    reused: e?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: e?.external ?? void 0
  };
}
function F(e, t, n, r, o) {
  let i = typeof t.unrepresentable == "function" ? t.unrepresentable({ zodSchema: e, path: r.path, message: o }) : t.unrepresentable;
  if (i === "any")
    return !1;
  if (i === void 0 || i === "throw")
    throw new Error(o);
  return Object.assign(n, i), !0;
}
function C(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  let o = e._zod.def, i = t.seen.get(e);
  if (i)
    return i.count++, n.schemaPath.includes(e) && (i.cycle = n.path), i.schema;
  let s = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, s), t.sharedDefsExtractedFor = void 0, t.sharedEmitDoneFor = void 0;
  let a = e._zod.toJSONSchema?.();
  if (a)
    s.schema = a;
  else {
    let u = {
      ...n,
      schemaPath: [...n.schemaPath, e],
      path: n.path
    };
    if (e._zod.processJSONSchema)
      e._zod.processJSONSchema(t, s.schema, u);
    else {
      let m = s.schema, g = t.processors[o.type];
      if (!g)
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${o.type}`);
      g(e, t, m, u);
    }
    let d = e._zod.parent;
    d && (s.ref || (s.ref = d), C(d, t, u), t.seen.get(d).isParent = !0);
  }
  let c = t.metadataRegistry.get(e);
  return c && He(s.schema, c), t.io === "input" && G(e) && (delete s.schema.examples, delete s.schema.default), t.io === "input" && "_prefault" in s.schema && ((r = s.schema).default ?? (r.default = s.schema._prefault)), delete s.schema._prefault, t.seen.get(e).schema;
}
function ja(e) {
  return e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function et(e, t) {
  let n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (e.external && e.sharedDefsExtractedFor === e.external)
    return;
  let r = /* @__PURE__ */ new Map();
  for (let s of e.seen.entries()) {
    let a = e.metadataRegistry.get(s[0])?.id;
    if (a) {
      let c = r.get(a);
      if (c && c !== s[0])
        throw new Error(`Duplicate schema id "${a}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      r.set(a, s[0]);
    }
  }
  let o = (s) => {
    let a = e.target === "draft-2020-12" ? "$defs" : "definitions";
    if (e.external) {
      let d = e.external.registry.get(s[0])?.id, m = e.external.uri ?? ((y) => y);
      if (d)
        return { ref: m(d) };
      let g = s[1].defId ?? s[1].schema.id ?? `schema${e.counter++}`;
      return s[1].defId = g, { defId: g, ref: `${m("__shared")}#/${a}/${ja(g)}` };
    }
    let c = "#", l = `${c}/${a}/`;
    if (s[1] === n && !s[1].schema.id)
      return { ref: c };
    let u = s[1].schema.id ?? `__schema${e.counter++}`;
    return { defId: u, ref: l + ja(u) };
  }, i = (s) => {
    if (s[1].schema.$ref)
      return;
    let a = s[1], { ref: c, defId: l } = o(s);
    a.def = { ...a.schema }, l && (a.defId = l);
    let u = a.schema;
    for (let d in u)
      delete u[d];
    u.$ref = c;
  };
  if (e.cycles === "throw")
    for (let s of e.seen.entries()) {
      let a = s[1];
      if (a.cycle)
        throw new Error(`Cycle detected: #/${a.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let s of e.seen.entries()) {
    let a = s[1];
    if (t === s[0]) {
      i(s);
      continue;
    }
    if (e.external) {
      let l = e.external.registry.get(s[0])?.id;
      if (t !== s[0] && l) {
        i(s);
        continue;
      }
    }
    if (e.metadataRegistry.get(s[0])?.id) {
      i(s);
      continue;
    }
    if (a.cycle) {
      i(s);
      continue;
    }
    a.count > 1 && e.reused === "ref" && i(s);
  }
  e.external && (e.sharedDefsExtractedFor = e.external);
}
function Va(e) {
  let t = e.anyOf;
  if (!Array.isArray(t) || t.length === 0 || e.type !== void 0)
    return;
  let n = [];
  for (let r of t) {
    if (!r || typeof r != "object")
      return;
    Va(r);
    let o = Object.keys(r);
    if (o.length !== 1 || o[0] !== "type")
      return;
    let i = r.type;
    for (let s of Array.isArray(i) ? i : [i]) {
      if (typeof s != "string")
        return;
      n.includes(s) || n.push(s);
    }
  }
  delete e.anyOf, e.type = n.length === 1 ? n[0] : n;
}
var Ua = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]), Fa = ["oneOf", "anyOf"];
function Ba(e) {
  let t = e.additionalProperties;
  return t === void 0 || t === !1 || typeof t != "object" || t === null ? null : Object.keys(t).length ? t : null;
}
function mr(e) {
  let t = [];
  for (let i of e) {
    if (typeof i != "object" || i.type !== "object")
      return null;
    for (let s in i)
      if (!Ua.has(s))
        return null;
    t.push(i);
  }
  let n = {}, r = /* @__PURE__ */ new Set();
  for (let i of t) {
    for (let s in i.properties) {
      if (Object.prototype.hasOwnProperty.call(n, s))
        continue;
      let a = [];
      for (let l of t) {
        let u = l.properties?.[s] ?? Ba(l);
        u != null && (a.some((d) => JSON.stringify(d) === JSON.stringify(u)) || a.push(u));
      }
      let c = a.length === 1 ? a[0] : mr(a) ?? { allOf: a };
      K(n, s, c);
    }
    for (let s of i.required ?? [])
      r.add(s);
  }
  let o = { type: "object", properties: n };
  if (r.size && (o.required = [...r]), t.every((i) => i.additionalProperties === !1))
    o.additionalProperties = !1;
  else {
    let i = [];
    for (let s of t) {
      let a = Ba(s);
      a && !i.some((c) => JSON.stringify(c) === JSON.stringify(a)) && i.push(a);
    }
    i.length === 1 ? o.additionalProperties = i[0] : i.length > 1 && (o.additionalProperties = { allOf: i });
  }
  return o;
}
function mp(e) {
  let t = e.allOf;
  if (!Array.isArray(t) || t.length < 2)
    return;
  for (let o of Ua)
    if (o in e)
      return;
  let n = t.filter((o) => Fa.some((i) => Array.isArray(o[i]))), r = null;
  if (!n.length)
    r = mr(t);
  else {
    let o = n[0], i = Fa.find((c) => Array.isArray(o[c]));
    if (Object.keys(o).length !== 1)
      return;
    let s = t.filter((c) => c !== o), a = o[i].map((c) => mr([...s, c]));
    if (a.some((c) => !c))
      return;
    r = { [i]: a };
  }
  r && (delete e.allOf, He(e, r));
}
function tt(e, t) {
  let n = e.seen.get(t);
  if (!n)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  let r = (a) => {
    let c = e.seen.get(a);
    if (c.ref === null)
      return;
    let l = c.def ?? c.schema, u = { ...l }, d = c.ref;
    if (c.ref = null, d) {
      r(d);
      let g = e.seen.get(d), y = g.schema;
      if (y.$ref && (e.target === "draft-07" || e.target === "draft-04" || e.target === "openapi-3.0") ? (l.allOf = l.allOf ?? [], l.allOf.push(y)) : He(l, y), He(l, u), a._zod.parent === d)
        for (let T in l)
          T === "$ref" || T === "allOf" || T in u || delete l[T];
      if (y.$ref && g.def)
        for (let T in l)
          T === "$ref" || T === "allOf" || T in g.def && JSON.stringify(l[T]) === JSON.stringify(g.def[T]) && delete l[T];
    }
    let m = a._zod.parent;
    if (m && m !== d) {
      r(m);
      let g = e.seen.get(m);
      if (g?.schema.$ref && (l.$ref = g.schema.$ref, g.def))
        for (let y in l)
          y === "$ref" || y === "allOf" || y in g.def && JSON.stringify(l[y]) === JSON.stringify(g.def[y]) && delete l[y];
    }
    e.override({
      zodSchema: a,
      jsonSchema: l,
      path: c.path ?? []
    });
  };
  if (!e.external || e.sharedEmitDoneFor !== e.external) {
    for (let a of [...e.seen.entries()].reverse())
      r(a[0]);
    if (e.target !== "openapi-3.0")
      for (let a of e.seen.entries())
        Va(a[1].def ?? a[1].schema);
    for (let a of e.deferred)
      a();
    if (e.intersections.length) {
      let a = /* @__PURE__ */ new Map();
      for (let c of e.seen.values())
        for (let l of [c.schema, c.def]) {
          let u = l?.allOf;
          if (!Array.isArray(u))
            continue;
          let d = a.get(u);
          d ? d.push(l) : a.set(u, [l]);
        }
      for (let c of e.intersections)
        for (let l of a.get(c) ?? [])
          mp(l);
    }
  }
  let o = {};
  if (e.target === "draft-2020-12" ? o.$schema = "https://json-schema.org/draft/2020-12/schema" : e.target === "draft-07" ? o.$schema = "http://json-schema.org/draft-07/schema#" : e.target === "draft-04" ? o.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri) {
    let a = e.external.registry.get(t)?.id;
    if (!a)
      throw new Error("Schema is missing an `id` property");
    o.$id = e.external.uri(a);
  }
  He(o, n.defId ? n.schema : n.def ?? n.schema);
  let i = e.metadataRegistry.get(t)?.id;
  i !== void 0 && o.id === i && delete o.id;
  let s = e.external?.defs ?? {};
  if (!e.external || e.sharedEmitDoneFor !== e.external)
    for (let a of e.seen.entries()) {
      let c = a[1];
      c.def && c.defId && (c.def.id === c.defId && delete c.def.id, K(s, c.defId, c.def));
    }
  e.external && (e.sharedEmitDoneFor = e.external), e.external || Object.keys(s).length > 0 && (e.target === "draft-2020-12" ? o.$defs = s : o.definitions = s);
  try {
    let a = JSON.parse(JSON.stringify(o));
    return Object.defineProperty(a, "~standard", {
      value: {
        ...t["~standard"],
        jsonSchema: {
          input: Xe(t, "input", e.processors),
          output: Xe(t, "output", e.processors)
        }
      },
      enumerable: !1,
      writable: !1
    }), a;
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function G(e, t) {
  let n = t ?? { seen: /* @__PURE__ */ new Set() };
  if (n.seen.has(e))
    return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === "transform")
    return !0;
  if (r.type === "array")
    return G(r.element, n);
  if (r.type === "set")
    return G(r.valueType, n);
  if (r.type === "lazy")
    return G(r.getter(), n);
  if (r.type === "promise" || r.type === "optional" || r.type === "nonoptional" || r.type === "nullable" || r.type === "readonly" || r.type === "default" || r.type === "prefault" || r.type === "catch")
    return G(r.innerType, n);
  if (r.type === "intersection")
    return G(r.left, n) || G(r.right, n);
  if (r.type === "record" || r.type === "map")
    return G(r.keyType, n) || G(r.valueType, n);
  if (r.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : G(r.in, n) || G(r.out, n);
  if (r.type === "object") {
    for (let o in r.shape)
      if (G(r.shape[o], n))
        return !0;
    return !1;
  }
  if (r.type === "union") {
    for (let o of r.options)
      if (G(o, n))
        return !0;
    return !1;
  }
  if (r.type === "tuple") {
    for (let o of r.items)
      if (G(o, n))
        return !0;
    return !!(r.rest && G(r.rest, n));
  }
  return !1;
}
var Ja = (e, t = {}) => (n) => {
  let r = Qe({ ...n, processors: t });
  return C(e, r), et(r, e), tt(r, e);
}, Xe = (e, t, n = {}) => (r) => {
  let { libraryOptions: o, target: i } = r ?? {}, s = Qe({ ...o ?? {}, target: i, io: t, processors: n });
  return C(e, s), et(s, e), tt(s, e);
};

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/core/json-schema-processors.js
var $e = (e, t, n) => {
  (e[t] === void 0 || n > e[t]) && (e[t] = n);
}, Ne = (e, t, n) => {
  (e[t] === void 0 || n < e[t]) && (e[t] = n);
}, Ga = (e, t) => {
  $e(e, "minimum", t), Ne(e, "maximum", t);
}, Ha = (e, t) => {
  e.multipleOf ?? (e.multipleOf = []), e.multipleOf.includes(t) || e.multipleOf.push(t);
}, Xa = (e, t) => {
  e.patterns ?? (e.patterns = /* @__PURE__ */ new Set()), e.patterns.add(t);
}, Qa = (e, t) => {
  e.mime = e.mime ? e.mime.filter((n) => t.includes(n)) : [...t];
}, ec = (e, t) => {
  e.format = t, t.includes("int") && (e.isInt = !0);
}, Ka = (e, t) => $e(e, "minimum", t.minimum), Wa = (e, t) => Ne(e, "maximum", t.maximum), Ya = (e) => (t, n) => {
  ec(t, n.format);
  let [r, o] = e[n.format];
  $e(t, "minimum", r), Ne(t, "maximum", o);
}, gp = {
  greater_than: (e, t) => $e(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
  less_than: (e, t) => Ne(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
  multiple_of: (e, t) => Ha(e, t.value),
  number_format: Ya(je),
  bigint_format: Ya(ft),
  min_length: Ka,
  max_length: Wa,
  length_equals: (e, t) => Ga(e, t.length),
  min_size: Ka,
  max_size: Wa,
  size_equals: (e, t) => Ga(e, t.size),
  string_format: (e, t) => {
    ec(e, t.format), t.pattern && Xa(e, t.pattern), (t.format === "base64" || t.format === "base64url") && (e.contentEncoding = t.format), (t.local || t.precision === -1) && (e.laxFormat = !0);
  },
  mime_type: (e, t) => Qa(e, t.mime)
};
function Y(e) {
  let t = {}, n = e._zod.def, r = e._zod.traits.has("$ZodCheck") ? [e, ...n.checks ?? []] : n.checks ?? [];
  for (let i of r)
    gp[i._zod.def.check]?.(t, i._zod.def);
  let o = e._zod.bag;
  o.minimum !== void 0 && $e(t, "minimum", o.minimum), o.exclusiveMinimum !== void 0 && $e(t, "exclusiveMinimum", o.exclusiveMinimum), o.maximum !== void 0 && Ne(t, "maximum", o.maximum), o.exclusiveMaximum !== void 0 && Ne(t, "exclusiveMaximum", o.exclusiveMaximum), o.multipleOf !== void 0 && Ha(t, o.multipleOf), o.format !== void 0 && (t.format ?? (t.format = o.format), o.format.includes("int") && (t.isInt = !0)), o.mime && Qa(t, o.mime);
  for (let i of o.patterns ?? [])
    Xa(t, i);
  return t;
}
var yp = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
}, hp = /* @__PURE__ */ new Map([
  [Yn, fi],
  [kt, mi]
]), tc = (e) => hp.get(e) ?? e, hr = (e, t, n, r) => {
  let o = n;
  o.type = "string";
  let { minimum: i, maximum: s, format: a, patterns: c, contentEncoding: l, laxFormat: u } = Y(e);
  if (typeof i == "number" && (o.minLength = i), typeof s == "number" && (o.maxLength = s), a && (o.format = yp[a] ?? a, o.format === "" && delete o.format, (a === "time" || u) && delete o.format), l && (o.contentEncoding = l), c && c.size > 0) {
    let d = [...c].map(tc);
    d.length === 1 ? o.pattern = d[0].source : d.length > 1 && (o.allOf = [
      ...d.map((m) => ({
        ...t.target === "draft-07" || t.target === "draft-04" || t.target === "openapi-3.0" ? { type: "string" } : {},
        pattern: m.source
      }))
    ]);
  }
}, br = (e, t, n, r) => {
  let o = n, { minimum: i, maximum: s, multipleOf: a, exclusiveMaximum: c, exclusiveMinimum: l, isInt: u } = Y(e);
  o.type = u ? "integer" : "number";
  let d = typeof l == "number" && l >= (i ?? Number.NEGATIVE_INFINITY), m = typeof c == "number" && c <= (s ?? Number.POSITIVE_INFINITY), g = t.target === "draft-04" || t.target === "openapi-3.0";
  if (d ? g ? (o.minimum = l, o.exclusiveMinimum = !0) : o.exclusiveMinimum = l : typeof i == "number" && (o.minimum = i), m ? g ? (o.maximum = c, o.exclusiveMaximum = !0) : o.exclusiveMaximum = c : typeof s == "number" && (o.maximum = s), a) {
    let y = /* @__PURE__ */ new Set();
    for (let I of a)
      Number.isFinite(I) && I !== 0 ? y.add(Math.abs(I)) : F(e, t, o, r, `A multipleOf divisor of ${I} cannot be represented in JSON Schema`);
    let [x, ...T] = y;
    x !== void 0 && (o.multipleOf = x), T.length && (o.allOf = [...o.allOf ?? [], ...T.map((I) => ({ multipleOf: I }))]);
  }
}, xr = (e, t, n, r) => {
  n.type = "boolean";
}, nc = (e, t, n, r) => {
  F(e, t, n, r, "BigInt cannot be represented in JSON Schema");
}, rc = (e, t, n, r) => {
  F(e, t, n, r, "Symbols cannot be represented in JSON Schema");
}, Tr = (e, t, n, r) => {
  t.target === "openapi-3.0" ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
}, oc = (e, t, n, r) => {
  F(e, t, n, r, "Undefined cannot be represented in JSON Schema");
}, ic = (e, t, n, r) => {
  F(e, t, n, r, "Void cannot be represented in JSON Schema");
}, _r = (e, t, n, r) => {
  n.not = {};
}, wr = (e, t, n, r) => {
}, zr = (e, t, n, r) => {
}, sc = (e, t, n, r) => {
  F(e, t, n, r, "Date cannot be represented in JSON Schema");
}, vr = (e, t, n, r) => {
  let o = e._zod.def, i = Ee(o.entries);
  if (i.length === 0) {
    n.not = {};
    return;
  }
  i.every((s) => typeof s == "number") && (n.type = "number"), i.every((s) => typeof s == "string") && (n.type = "string"), n.enum = i;
}, Sr = (e, t, n, r) => {
  let o = e._zod.def;
  if (o.values.length === 0) {
    n.not = {};
    return;
  }
  let i = [];
  for (let s of o.values)
    if (s === void 0) {
      if (F(e, t, n, r, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof s == "bigint") {
      if (F(e, t, n, r, "BigInt literals cannot be represented in JSON Schema"))
        return;
      i.push(Number(s));
    } else
      i.push(s);
  if (i.length !== 0)
    if (i.length === 1) {
      let s = i[0];
      n.type = s === null ? "null" : typeof s, t.target === "draft-04" || t.target === "openapi-3.0" ? n.enum = [s] : n.const = s;
    } else
      i.every((s) => typeof s == "number") && (n.type = "number"), i.every((s) => typeof s == "string") && (n.type = "string"), i.every((s) => typeof s == "boolean") && (n.type = "boolean"), i.every((s) => s === null) && (n.type = "null"), n.enum = i;
}, ac = (e, t, n, r) => {
  F(e, t, n, r, "NaN cannot be represented in JSON Schema");
}, cc = (e, t, n, r) => {
  let o = n, i = e._zod.pattern;
  if (!i)
    throw new Error("Pattern not found in template literal");
  o.type = "string", o.pattern = i.source;
}, uc = (e, t, n, r) => {
  let o = n;
  o.type = "string", o.format = "binary", o.contentEncoding = "binary";
  let { minimum: i, maximum: s, mime: a } = Y(e);
  i !== void 0 && (o.minLength = i), s !== void 0 && (o.maxLength = s), a && (a.length === 0 ? o.not = {} : a.length === 1 ? o.contentMediaType = a[0] : o.anyOf = a.map((c) => ({ contentMediaType: c })));
}, lc = (e, t, n, r) => {
  n.type = "boolean";
}, Er = (e, t, n, r) => {
  F(e, t, n, r, "Custom types cannot be represented in JSON Schema");
}, pc = (e, t, n, r) => {
  F(e, t, n, r, "Function types cannot be represented in JSON Schema");
}, Ir = (e, t, n, r) => {
  F(e, t, n, r, "Transforms cannot be represented in JSON Schema");
}, dc = (e, t, n, r) => {
  F(e, t, n, r, "Map cannot be represented in JSON Schema");
}, fc = (e, t, n, r) => {
  F(e, t, n, r, "Set cannot be represented in JSON Schema");
}, kr = (e, t, n, r) => {
  let o = n, i = e._zod.def, { minimum: s, maximum: a } = Y(e);
  typeof s == "number" && (o.minItems = s), typeof a == "number" && (o.maxItems = a), o.type = "array", o.items = C(i.element, t, {
    ...r,
    path: [...r.path, "items"]
  });
};
function nt(e) {
  let t = e._zod.def;
  return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform") ? nt(t.out) : t.type === "catch" ? nt(t.innerType) : e._zod.optin;
}
var Cr = (e, t, n, r) => {
  let o = n, i = e._zod.def, s = i.shape;
  if (Object.getOwnPropertySymbols(s).length && F(e, t, o, r, "Symbol keys cannot be represented in JSON Schema"))
    return;
  o.type = "object", o.properties = {};
  for (let l in s)
    K(o.properties, l, C(s[l], t, {
      ...r,
      path: [...r.path, "properties", l]
    }));
  let c = [];
  for (let l of Object.keys(s)) {
    let u = i.shape[l];
    (t.io === "input" ? nt(u) === void 0 : u._zod.optout === void 0) && c.push(l);
  }
  c.length > 0 && (o.required = c), i.catchall?._zod.def.type === "never" ? o.additionalProperties = !1 : i.catchall ? i.catchall && (o.additionalProperties = C(i.catchall, t, {
    ...r,
    path: [...r.path, "additionalProperties"]
  })) : t.io === "output" && (o.additionalProperties = !1);
}, Ar = (e, t, n, r) => {
  let o = e._zod.def, i = o.inclusive === !1, s = o.options.map((a, c) => C(a, t, {
    ...r,
    path: [...r.path, i ? "oneOf" : "anyOf", c]
  }));
  i ? n.oneOf = s : n.anyOf = s;
}, Or = (e, t, n, r) => {
  let o = e._zod.def, i = C(o.left, t, {
    ...r,
    path: [...r.path, "allOf", 0]
  }), s = C(o.right, t, {
    ...r,
    path: [...r.path, "allOf", 1]
  }), a = (l) => "allOf" in l && Object.keys(l).length === 1, c = [
    ...a(i) ? i.allOf : [i],
    ...a(s) ? s.allOf : [s]
  ];
  n.allOf = c, t.intersections.push(c);
}, mc = (e, t, n, r) => {
  let o = n, i = e._zod.def;
  o.type = "array";
  let s = t.target === "draft-2020-12" ? "prefixItems" : "items", a = t.target === "draft-2020-12" || t.target === "openapi-3.0" ? "items" : "additionalItems", c = i.items.map((x, T) => C(x, t, {
    ...r,
    path: [...r.path, s, T]
  })), l = i.rest ? C(i.rest, t, {
    ...r,
    path: [...r.path, a, ...t.target === "openapi-3.0" ? [i.items.length] : []]
  }) : null, u = i.items.length;
  for (; u > 0; ) {
    let x = i.items[u - 1];
    if (!(t.io === "input" ? nt(x) !== void 0 : x._zod.optout === "optional"))
      break;
    u--;
  }
  let d = i.items.length, m = !i.rest;
  t.target === "draft-2020-12" ? (o.prefixItems = c, m ? o.items = !1 : l && (o.items = l), u > 0 && (o.minItems = u), m && (o.maxItems = d)) : t.target === "openapi-3.0" ? (o.items = {
    anyOf: c
  }, l && o.items.anyOf.push(l), u > 0 && (o.minItems = u), m && (o.maxItems = d)) : (o.items = c, m ? o.additionalItems = !1 : l && (o.additionalItems = l), u > 0 && (o.minItems = u), m && (o.maxItems = d));
  let { minimum: g, maximum: y } = Y(e);
  typeof g == "number" && (o.minItems = g), typeof y == "number" && (o.maxItems = y);
};
function gr(e, t, n) {
  if (t.$ref) {
    if (n.has(t))
      return t;
    n.add(t);
    let y = e.get(t)?.def;
    if (!y)
      return t;
    let x = gr(e, y, n);
    return x === y ? t : x;
  }
  for (let y of ["anyOf", "oneOf"]) {
    let x = t[y];
    if (!Array.isArray(x))
      continue;
    let T = x.map((I) => gr(e, I, n));
    T.some((I, J) => I !== x[J]) && (t = { ...t, [y]: T });
  }
  let r = Array.isArray(t.type) ? t.type : [t.type], o = !r.includes("string") && r.some((y) => y === "number" || y === "integer"), i = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
  if (!o && !i?.some((y) => typeof y == "number"))
    return t;
  let { minimum: s, maximum: a, exclusiveMinimum: c, exclusiveMaximum: l, multipleOf: u, format: d, id: m, ...g } = t;
  return g.enum ? g.enum = g.enum.map((y) => typeof y == "number" ? String(y) : y) : typeof g.const == "number" && (g.const = String(g.const)), o && (g.type = "string", i || (g.pattern = (r.includes("number") ? Ue : Vn).source)), g;
}
var yr = /* @__PURE__ */ new WeakMap();
function bp(e) {
  let t = /* @__PURE__ */ new Map();
  for (let r of e.seen.values())
    r.def && !t.has(r.schema) && t.set(r.schema, r);
  let n = /* @__PURE__ */ new Map();
  for (let r of yr.get(e) ?? []) {
    let o = e.seen.get(r), i = (o?.def ?? o?.schema)?.propertyNames;
    if (!i || i === !0 || n.has(i))
      continue;
    let s = gr(t, i, /* @__PURE__ */ new Set());
    s !== i && n.set(i, s);
  }
  if (n.size)
    for (let r of e.seen.values())
      for (let o of [r.schema, r.def]) {
        let i = o && n.get(o.propertyNames);
        i && (o.propertyNames = i);
      }
}
var Rr = (e, t, n, r) => {
  let o = n, i = e._zod.def;
  o.type = "object";
  let s = i.keyType, a = Y(s).patterns;
  if (i.mode === "loose" && a && a.size > 0) {
    let u = C(i.valueType, t, {
      ...r,
      path: [...r.path, "patternProperties", "*"]
    });
    o.patternProperties = {};
    for (let d of a)
      K(o.patternProperties, tc(d).source, u);
  } else {
    if (t.target === "draft-07" || t.target === "draft-2020-12") {
      o.propertyNames = C(i.keyType, t, {
        ...r,
        path: [...r.path, "propertyNames"]
      });
      let u = yr.get(t);
      u || (u = [], yr.set(t, u), t.deferred.push(() => bp(t))), u.push(e);
    }
    o.additionalProperties = C(i.valueType, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    });
  }
  let c = s._zod.values, l = t.io === "input" && nt(i.valueType) !== void 0;
  if (c && !i.partial && !l) {
    let u = [...c].filter((d) => typeof d == "string" || typeof d == "number");
    u.length > 0 && (o.required = u.map(String));
  }
}, $r = (e, t, n, r) => {
  let o = e._zod.def, i = C(o.innerType, t, r), s = t.seen.get(e);
  t.target === "openapi-3.0" ? (s.ref = o.innerType, n.nullable = !0) : n.anyOf = [i, { type: "null" }];
}, Nr = (e, t, n, r) => {
  let o = e._zod.def;
  C(o.innerType, t, r);
  let i = t.seen.get(e);
  i.ref = o.innerType;
}, Pr = Symbol();
function gc(e, t, n, r, o) {
  let i = !1, s = JSON.stringify(e, (a, c) => typeof c != "bigint" ? c : (i = !0, null));
  return i ? (F(t, n, r, o, "BigInt defaults cannot be represented in JSON Schema"), Pr) : JSON.parse(s);
}
var Lr = (e, t, n, r) => {
  let o = e._zod.def;
  C(o.innerType, t, r);
  let i = t.seen.get(e);
  i.ref = o.innerType;
  let s = gc(o.defaultValue, e, t, n, r);
  s !== Pr && (n.default = s);
}, Dr = (e, t, n, r) => {
  let o = e._zod.def;
  C(o.innerType, t, r);
  let i = t.seen.get(e);
  if (i.ref = o.innerType, t.io !== "input")
    return;
  let s = gc(o.defaultValue, e, t, n, r);
  s !== Pr && (n._prefault = s);
}, Mr = (e, t, n, r) => {
  let o = e._zod.def;
  C(o.innerType, t, r);
  let i = t.seen.get(e);
  i.ref = o.innerType;
  let s;
  try {
    s = o.catchValue(void 0);
  } catch {
    F(e, t, n, r, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  n.default = s;
}, Zr = (e, t, n, r) => {
  let o = e._zod.def, i = o.in._zod.traits.has("$ZodTransform"), s = t.io === "input" ? i ? o.out : o.in : o.out;
  C(s, t, r);
  let a = t.seen.get(e);
  a.ref = s;
}, jr = (e, t, n, r) => {
  let o = e._zod.def;
  C(o.innerType, t, r);
  let i = t.seen.get(e);
  i.ref = o.innerType, n.readOnly = !0;
}, yc = (e, t, n, r) => {
  let o = e._zod.def;
  C(o.innerType, t, r);
  let i = t.seen.get(e);
  i.ref = o.innerType;
}, Mt = (e, t, n, r) => {
  let o = e._zod.def;
  C(o.innerType, t, r);
  let i = t.seen.get(e);
  i.ref = o.innerType;
}, Fr = (e, t, n, r) => {
  let o = e._zod.innerType;
  C(o, t, r);
  let i = t.seen.get(e);
  i.ref = o;
}, qa = {
  string: hr,
  number: br,
  boolean: xr,
  bigint: nc,
  symbol: rc,
  null: Tr,
  undefined: oc,
  void: ic,
  never: _r,
  any: wr,
  unknown: zr,
  date: sc,
  enum: vr,
  literal: Sr,
  nan: ac,
  template_literal: cc,
  file: uc,
  success: lc,
  custom: Er,
  function: pc,
  transform: Ir,
  map: dc,
  set: fc,
  array: kr,
  object: Cr,
  union: Ar,
  intersection: Or,
  tuple: mc,
  record: Rr,
  nullable: $r,
  nonoptional: Nr,
  default: Lr,
  prefault: Dr,
  catch: Mr,
  pipe: Zr,
  readonly: jr,
  promise: yc,
  optional: Mt,
  lazy: Fr
};
function Br(e, t) {
  if ("_idmap" in e) {
    let r = e, o = Qe({ ...t, processors: qa }), i = {};
    for (let c of r._idmap.entries()) {
      let [l, u] = c;
      C(u, o);
    }
    let s = {}, a = {
      registry: r,
      uri: t?.uri,
      defs: i
    };
    o.external = a;
    for (let c of r._idmap.entries()) {
      let [l, u] = c;
      et(o, u), K(s, l, tt(o, u));
    }
    if (Object.keys(i).length > 0) {
      let c = o.target === "draft-2020-12" ? "$defs" : "definitions";
      s.__shared = {
        [c]: i
      };
    }
    return { schemas: s };
  }
  let n = Qe({ ...t, processors: qa });
  return C(e, n), et(n, e), tt(n, e);
}

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/classic/errors.js
var hc = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function jt(e, t, n) {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    get() {
      let r = n(this);
      return Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 }), r;
    },
    set(r) {
      Object.defineProperty(this, t, { value: r, configurable: !0, writable: !0 });
    }
  });
}
var Ip = (e, t) => {
  jo.init(e, t), e.name = "ZodError";
  let n = Object.getPrototypeOf(e);
  hc.has(n) || (hc.add(n), jt(n, "format", (r) => (o) => Bo(r, o)), jt(n, "flatten", (r) => (o) => Fo(r, o)), jt(n, "addIssue", (r) => (o) => {
    r.issues.push(o), r.message = JSON.stringify(r.issues, Ie, 2);
  }), jt(n, "addIssues", (r) => (o) => {
    r.issues.push(...o), r.message = JSON.stringify(r.issues, Ie, 2);
  }), Object.defineProperty(n, "isEmpty", {
    configurable: !0,
    enumerable: !1,
    get() {
      return this.issues.length === 0;
    }
  }));
};
var X = /* @__PURE__ */ f("ZodError", Ip, void 0, {
  Parent: Error
});

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/classic/parse.js
var bc = /* @__PURE__ */ bt(X), xc = /* @__PURE__ */ xt(X), Tc = /* @__PURE__ */ Tt(X), _c = /* @__PURE__ */ _t(X), wc = /* @__PURE__ */ Uo(X), zc = /* @__PURE__ */ Jo(X), vc = /* @__PURE__ */ Go(X), Sc = /* @__PURE__ */ Ko(X), Ec = /* @__PURE__ */ Wo(X), Ic = /* @__PURE__ */ Yo(X), kc = /* @__PURE__ */ qo(X), Cc = /* @__PURE__ */ Ho(X);

// ../../node_modules/.pnpm/zod@4.6.6/node_modules/zod/v4/classic/schemas.js
function Cp() {
  W.localeError || H(ea());
}
function Vt() {
  W.memoizer || H({ memoizer: Qs() });
}
var O = /* @__PURE__ */ f("ZodType", (e, t) => (Cp(), k.init(e, t), e.def = t, e.type = t.type, e), {
  check(...e) {
    let t = this.def;
    return this.clone(w.mergeDefs(t, {
      checks: [
        ...t.checks ?? [],
        ...e.map((n) => typeof n == "function" ? { _zod: { check: n, def: { check: "custom" }, onattach: [] } } : n)
      ]
    }), { parent: !0 });
  },
  with(...e) {
    return this.check(...e);
  },
  clone(e, t) {
    return ee(this, e, t);
  },
  brand() {
    return this;
  },
  register(e, t) {
    return e.add(this, t), this;
  },
  refine(e, t) {
    return this.check(Id(e, t));
  },
  superRefine(e, t) {
    return this.check(kd(e, t));
  },
  overwrite(e) {
    return this.check(be(e));
  },
  optional() {
    return Rc(this);
  },
  exactOptional() {
    return fd(this);
  },
  nullable() {
    return $c(this);
  },
  nullish() {
    return Rc($c(this));
  },
  nonoptional(e) {
    return xd(this, e);
  },
  array() {
    return b(this);
  },
  or(e) {
    return q([this, e]);
  },
  and(e) {
    return ud(this, e);
  },
  transform(e) {
    return Nc(this, dd(e));
  },
  default(e) {
    return yd(this, e);
  },
  prefault(e) {
    return bd(this, e);
  },
  catch(e) {
    return _d(this, e);
  },
  pipe(e) {
    return Nc(this, e);
  },
  readonly() {
    return vd(this);
  },
  describe(e) {
    let t = this.clone();
    return _e.add(t, { description: e }), t;
  },
  meta(...e) {
    if (e.length === 0)
      return _e.get(this);
    let t = this.clone();
    return _e.add(t, e[0]), t;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(e, ...t) {
    return t.length === 0 ? e(this) : e(this, ...t);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return w.hide(this, "~standard", {
      ...Wn(this),
      jsonSchema: {
        input: Xe(this, "input"),
        output: Xe(this, "output")
      }
    });
  },
  set "~standard"(e) {
    w.own(this, "~standard", e);
  },
  parse: function e(t, n) {
    return bc(this, t, n, { callee: e });
  },
  parseAsync: async function e(t, n) {
    return await xc(this, t, n, { callee: e });
  },
  safeParse(e, t) {
    return Tc(this, e, t);
  },
  async safeParseAsync(e, t) {
    return _c(this, e, t);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(e) {
    w.own(this, "spa", e);
  },
  validate(e, t) {
    return Zn(this, e, t);
  },
  validateAsync(e, t) {
    return jn(this, e, t);
  },
  encode: function e(t, n) {
    return wc(this, t, n, { callee: e });
  },
  decode: function e(t, n) {
    return zc(this, t, n, { callee: e });
  },
  encodeAsync: async function e(t, n) {
    return await vc(this, t, n, { callee: e });
  },
  decodeAsync: async function e(t, n) {
    return await Sc(this, t, n, { callee: e });
  },
  safeEncode(e, t) {
    return Ec(this, e, t);
  },
  safeDecode(e, t) {
    return Ic(this, e, t);
  },
  async safeEncodeAsync(e, t) {
    return kc(this, e, t);
  },
  async safeDecodeAsync(e, t) {
    return Cc(this, e, t);
  },
  toJSONSchema(e) {
    return Ja(this, {})(e);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return _e.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
}), Pc = /* @__PURE__ */ f(
  "_ZodString",
  (e, t) => {
    It.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => hr(e, n, r, o);
  },
  /* @__PURE__ */ w.derived({
    format: (e) => Y(e).format ?? null,
    minLength: (e) => Y(e).minimum ?? null,
    maxLength: (e) => Y(e).maximum ?? null
  }, {
    regex(...e) {
      return this.check(rr(...e));
    },
    includes(...e) {
      return this.check(sr(...e));
    },
    startsWith(...e) {
      return this.check(ar(...e));
    },
    endsWith(...e) {
      return this.check(cr(...e));
    },
    min(...e) {
      return this.check(Re(...e));
    },
    max(...e) {
      return this.check(Lt(...e));
    },
    length(...e) {
      return this.check(Dt(...e));
    },
    nonempty(...e) {
      return this.check(Re(1, ...e));
    },
    lowercase(e) {
      return this.check(or(e));
    },
    uppercase(e) {
      return this.check(ir(e));
    },
    trim() {
      return this.check(lr());
    },
    normalize(...e) {
      return this.check(ur(...e));
    },
    toLowerCase() {
      return this.check(pr());
    },
    toUpperCase() {
      return this.check(dr());
    },
    slugify() {
      return this.check(fr());
    }
  })
), Ap = /* @__PURE__ */ f("ZodString", (e, t) => {
  It.init(e, t), Pc.init(e, t);
}, {
  email(e) {
    return this.check(oa(Pp, e));
  },
  url(e) {
    return this.check(la(Dp, e));
  },
  jwt(e) {
    return this.check(Sa(Xp, e));
  },
  emoji(e) {
    return this.check(pa(Mp, e));
  },
  guid(e) {
    return this.check(ia(Lp, e));
  },
  uuid(e) {
    return this.check(sa(Ft, e));
  },
  uuidv4(e) {
    return this.check(aa(Ft, e));
  },
  uuidv6(e) {
    return this.check(ca(Ft, e));
  },
  uuidv7(e) {
    return this.check(ua(Ft, e));
  },
  nanoid(e) {
    return this.check(da(Zp, e));
  },
  cuid(e) {
    return this.check(fa(jp, e));
  },
  cuid2(e) {
    return this.check(ma(Fp, e));
  },
  ulid(e) {
    return this.check(ga(Bp, e));
  },
  base64(e) {
    return this.check(wa(Yp, e));
  },
  base64url(e) {
    return this.check(za(qp, e));
  },
  xid(e) {
    return this.check(ya(Vp, e));
  },
  ksuid(e) {
    return this.check(ha(Up, e));
  },
  ipv4(e) {
    return this.check(ba(Jp, e));
  },
  ipv6(e) {
    return this.check(xa(Gp, e));
  },
  cidrv4(e) {
    return this.check(Ta(Kp, e));
  },
  cidrv6(e) {
    return this.check(_a(Wp, e));
  },
  e164(e) {
    return this.check(va(Hp, e));
  },
  datetime(e) {
    return this.check(Ea(Op, e));
  },
  date(e) {
    return this.check(Ia(Rp, e));
  },
  time(e) {
    return this.check(ka($p, e));
  },
  duration(e) {
    return this.check(Ca(Np, e));
  }
});
function p(e) {
  return ra(Ap, e);
}
var P = /* @__PURE__ */ f("ZodStringFormat", (e, t) => {
  $.init(e, t), Pc.init(e, t);
}), Op = /* @__PURE__ */ f("ZodISODateTime", (e, t) => {
  ls.init(e, t), P.init(e, t);
}), Rp = /* @__PURE__ */ f("ZodISODate", (e, t) => {
  ps.init(e, t), P.init(e, t);
}), $p = /* @__PURE__ */ f("ZodISOTime", (e, t) => {
  ds.init(e, t), P.init(e, t);
}), Np = /* @__PURE__ */ f("ZodISODuration", (e, t) => {
  fs.init(e, t), P.init(e, t);
}), Pp = /* @__PURE__ */ f("ZodEmail", (e, t) => {
  Qi.init(e, t), P.init(e, t);
});
var Lp = /* @__PURE__ */ f("ZodGUID", (e, t) => {
  Hi.init(e, t), P.init(e, t);
});
var Ft = /* @__PURE__ */ f("ZodUUID", (e, t) => {
  Xi.init(e, t), P.init(e, t);
});
var Dp = /* @__PURE__ */ f("ZodURL", (e, t) => {
  ns.init(e, t), P.init(e, t);
});
var Mp = /* @__PURE__ */ f("ZodEmoji", (e, t) => {
  rs.init(e, t), P.init(e, t);
});
var Zp = /* @__PURE__ */ f("ZodNanoID", (e, t) => {
  os.init(e, t), P.init(e, t);
});
var jp = /* @__PURE__ */ f("ZodCUID", (e, t) => {
  is.init(e, t), P.init(e, t);
});
var Fp = /* @__PURE__ */ f("ZodCUID2", (e, t) => {
  ss.init(e, t), P.init(e, t);
});
var Bp = /* @__PURE__ */ f("ZodULID", (e, t) => {
  as.init(e, t), P.init(e, t);
});
var Vp = /* @__PURE__ */ f("ZodXID", (e, t) => {
  cs.init(e, t), P.init(e, t);
});
var Up = /* @__PURE__ */ f("ZodKSUID", (e, t) => {
  us.init(e, t), P.init(e, t);
});
var Jp = /* @__PURE__ */ f("ZodIPv4", (e, t) => {
  ms.init(e, t), P.init(e, t);
});
var Gp = /* @__PURE__ */ f("ZodIPv6", (e, t) => {
  ys.init(e, t), P.init(e, t);
});
var Kp = /* @__PURE__ */ f("ZodCIDRv4", (e, t) => {
  hs.init(e, t), P.init(e, t);
});
var Wp = /* @__PURE__ */ f("ZodCIDRv6", (e, t) => {
  bs.init(e, t), P.init(e, t);
});
var Yp = /* @__PURE__ */ f("ZodBase64", (e, t) => {
  Ts.init(e, t), P.init(e, t);
});
var qp = /* @__PURE__ */ f("ZodBase64URL", (e, t) => {
  _s.init(e, t), P.init(e, t);
});
var Hp = /* @__PURE__ */ f("ZodE164", (e, t) => {
  ws.init(e, t), P.init(e, t);
});
var Xp = /* @__PURE__ */ f("ZodJWT", (e, t) => {
  zs.init(e, t), P.init(e, t);
});
var Lc = /* @__PURE__ */ f(
  "ZodNumber",
  (e, t) => {
    qn.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => br(e, n, r, o), e.isFinite = !0;
  },
  /* @__PURE__ */ w.derived({
    minValue: (e) => {
      let { minimum: t, exclusiveMinimum: n } = Y(e);
      return Math.max(t ?? Number.NEGATIVE_INFINITY, n ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (e) => {
      let { maximum: t, exclusiveMaximum: n } = Y(e);
      return Math.min(t ?? Number.POSITIVE_INFINITY, n ?? Number.POSITIVE_INFINITY);
    },
    isInt: (e) => {
      let { isInt: t, multipleOf: n } = Y(e);
      return !!t || !!n?.some(Number.isSafeInteger);
    },
    format: (e) => Y(e).format ?? null
  }, {
    gt(e, t) {
      return this.check(Nt(e, t));
    },
    gte(e, t) {
      return this.check(qe(e, t));
    },
    min(e, t) {
      return this.check(qe(e, t));
    },
    lt(e, t) {
      return this.check($t(e, t));
    },
    lte(e, t) {
      return this.check(Ye(e, t));
    },
    max(e, t) {
      return this.check(Ye(e, t));
    },
    int(e) {
      return this.check(Ac(e));
    },
    safe(e) {
      return this.check(Ac(e));
    },
    positive(e) {
      return this.check(Nt(0, e));
    },
    nonnegative(e) {
      return this.check(qe(0, e));
    },
    negative(e) {
      return this.check($t(0, e));
    },
    nonpositive(e) {
      return this.check(Ye(0, e));
    },
    multipleOf(e, t) {
      return this.check(Pt(e, t));
    },
    step(e, t) {
      return this.check(Pt(e, t));
    },
    finite() {
      return this;
    }
  })
);
function v(e) {
  return Aa(Lc, e);
}
var Qp = /* @__PURE__ */ f("ZodNumberFormat", (e, t) => {
  vs.init(e, t), Lc.init(e, t);
});
function Ac(e) {
  return Oa(Qp, e);
}
var ed = /* @__PURE__ */ f("ZodBoolean", (e, t) => {
  Ss.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => xr(e, n, r, o);
});
function E(e) {
  return Ra(ed, e);
}
var td = /* @__PURE__ */ f("ZodNull", (e, t) => {
  Es.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Tr(e, n, r, o);
});
function Dc(e) {
  return $a(td, e);
}
var nd = /* @__PURE__ */ f("ZodAny", (e, t) => {
  Is.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => wr(e, n, r, o);
});
function Ut() {
  return Na(nd);
}
var rd = /* @__PURE__ */ f("ZodUnknown", (e, t) => {
  ks.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => zr(e, n, r, o);
});
function Z() {
  return Pa(rd);
}
var od = /* @__PURE__ */ f("ZodNever", (e, t) => {
  Cs.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => _r(e, n, r, o);
});
function Jt(e) {
  return La(od, e);
}
var id = /* @__PURE__ */ f("ZodArray", (e, t) => {
  Vt(), As.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => kr(e, n, r, o), e.element = t.element;
}, {
  min(e, t) {
    return this.check(Re(e, t));
  },
  nonempty(e) {
    return this.check(Re(1, e));
  },
  max(e, t) {
    return this.check(Lt(e, t));
  },
  length(e, t) {
    return this.check(Dt(e, t));
  },
  unwrap() {
    return this.element;
  }
});
function b(e, t) {
  return Da(id, e, t);
}
var sd = /* @__PURE__ */ f("ZodObject", (e, t) => {
  Vt(), $s.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Cr(e, n, r, o), w.installLazyProp(e, "shape", (n) => n._zod.def.shape, !1);
}, {
  keyof() {
    return N(Object.keys(this._zod.def.shape));
  },
  catchall(e) {
    return this.clone(w.mergeDefs(this._zod.def, { catchall: e }));
  },
  passthrough() {
    return this.clone(w.mergeDefs(this._zod.def, { catchall: Z() }));
  },
  loose() {
    return this.clone(w.mergeDefs(this._zod.def, { catchall: Z() }));
  },
  strict() {
    return this.clone(w.mergeDefs(this._zod.def, { catchall: Jt() }));
  },
  strip() {
    return this.clone(w.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(e) {
    return w.extend(this, e);
  },
  safeExtend(e) {
    return w.safeExtend(this, e);
  },
  merge(e) {
    return w.merge(this, e);
  },
  pick(e) {
    return w.pick(this, e);
  },
  omit(e) {
    return w.omit(this, e);
  },
  partial(...e) {
    return w.partial(jc, this, e[0]);
  },
  exactPartial(...e) {
    return w.partial(Fc, this, e[0], "exactPartial");
  },
  required(...e) {
    return w.required(Bc, this, e[0]);
  }
});
function h(e, t) {
  let n = {
    type: "object",
    shape: e ?? {},
    ...w.normalizeParams(t)
  };
  return new sd(n);
}
var Mc = /* @__PURE__ */ f("ZodUnion", (e, t) => {
  Hn.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ar(e, n, r, o), e.options = t.options;
});
function q(e, t) {
  return new Mc({
    type: "union",
    options: e,
    ...w.normalizeParams(t)
  });
}
var ad = /* @__PURE__ */ f("ZodDiscriminatedUnion", (e, t) => {
  Mc.init(e, t), Ns.init(e, t);
});
function ie(e, t, n) {
  return new ad({
    type: "union",
    options: t,
    discriminator: e,
    ...w.normalizeParams(n)
  });
}
var cd = /* @__PURE__ */ f("ZodIntersection", (e, t) => {
  Ps.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Or(e, n, r, o);
});
function ud(e, t) {
  return new cd({
    type: "intersection",
    left: e,
    right: t
  });
}
var Oc = /* @__PURE__ */ f("ZodRecord", (e, t) => {
  Vt(), Ls.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Rr(e, n, r, o), e.keyType = t.keyType, e.valueType = t.valueType;
});
function A(e, t, n) {
  return !t || !t._zod ? new Oc({
    type: "record",
    keyType: p(),
    valueType: e,
    ...w.normalizeParams(t)
  }) : new Oc({
    type: "record",
    keyType: e,
    valueType: t,
    ...w.normalizeParams(n)
  });
}
var Bt = /* @__PURE__ */ f("ZodEnum", (e, t) => {
  Ds.init(e, t), O.init(e, t), e._zod.processJSONSchema = (r, o, i) => vr(e, r, o, i), e.enum = t.entries, e.options = [...e._zod.values];
  let n = new Set(Object.keys(t.entries));
  e.extract = (r, o) => {
    let i = {};
    for (let s of r)
      if (n.has(s))
        i[s] = t.entries[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new Bt({
      ...t,
      checks: [],
      ...w.normalizeParams(o),
      entries: i
    });
  }, e.exclude = (r, o) => {
    let i = { ...t.entries };
    for (let s of r)
      if (n.has(s))
        delete i[s];
      else
        throw new Error(`Key ${s} not found in enum`);
    return new Bt({
      ...t,
      checks: [],
      ...w.normalizeParams(o),
      entries: i
    });
  };
});
function N(e, t) {
  let n = Array.isArray(e) ? Object.fromEntries(e.map((r) => [r, r])) : e;
  return new Bt({
    type: "enum",
    entries: n,
    ...w.normalizeParams(t)
  });
}
function Zc(e, t) {
  return new Bt({
    type: "enum",
    entries: e,
    ...w.normalizeParams(t)
  });
}
var ld = /* @__PURE__ */ f("ZodLiteral", (e, t) => {
  Ms.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Sr(e, n, r, o), e.values = new Set(t.values), Object.defineProperty(e, "value", {
    get() {
      if (t.values.length > 1)
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      return t.values[0];
    }
  });
});
function z(e, t) {
  return new ld({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...w.normalizeParams(t)
  });
}
var pd = /* @__PURE__ */ f("ZodTransform", (e, t) => {
  Vt(), Zs.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Ir(e, n, r, o), e._zod.parse = (n, r) => {
    if (r.direction === "backward")
      throw new Oe(e.constructor.name);
    n.addIssue = (i) => {
      if (typeof i == "string")
        n.issues.push(w.issue(i, n.value, t));
      else {
        let s = i;
        s.fatal && (s.continue = !1), s.code ?? (s.code = "custom"), "input" in s || (s.input = n.value), s.inst ?? (s.inst = e), n.issues.push(w.issue(s));
      }
    };
    let o = t.transform(n.value, n);
    return o instanceof Promise ? o.then((i) => (n.value = i, n)) : (n.value = o, n);
  };
});
function dd(e) {
  return new pd({
    type: "transform",
    transform: e
  });
}
var jc = /* @__PURE__ */ f("ZodOptional", (e, t) => {
  Xn.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Mt(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function Rc(e) {
  return new jc({
    type: "optional",
    innerType: e
  });
}
var Fc = /* @__PURE__ */ f("ZodExactOptional", (e, t) => {
  js.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Mt(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function fd(e) {
  return new Fc({
    type: "optional",
    innerType: e
  });
}
var md = /* @__PURE__ */ f("ZodNullable", (e, t) => {
  Fs.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => $r(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function $c(e) {
  return new md({
    type: "nullable",
    innerType: e
  });
}
var gd = /* @__PURE__ */ f("ZodDefault", (e, t) => {
  Bs.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Lr(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
});
function yd(e, t) {
  return new gd({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : w.shallowClone(t);
    }
  });
}
var hd = /* @__PURE__ */ f("ZodPrefault", (e, t) => {
  Vs.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Dr(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function bd(e, t) {
  return new hd({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : w.shallowClone(t);
    }
  });
}
var Bc = /* @__PURE__ */ f("ZodNonOptional", (e, t) => {
  Us.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Nr(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function xd(e, t) {
  return new Bc({
    type: "nonoptional",
    innerType: e,
    ...w.normalizeParams(t)
  });
}
var Td = /* @__PURE__ */ f("ZodCatch", (e, t) => {
  Js.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Mr(e, n, r, o), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
});
function _d(e, t) {
  return new Td({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : w.constantCatch(t)
  });
}
var wd = /* @__PURE__ */ f("ZodPipe", (e, t) => {
  Gs.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Zr(e, n, r, o), e.in = t.in, e.out = t.out;
});
function Nc(e, t) {
  return new wd({
    type: "pipe",
    in: e,
    out: t
    // ...util.normalizeParams(params),
  });
}
var zd = /* @__PURE__ */ f("ZodReadonly", (e, t) => {
  Ks.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => jr(e, n, r, o), e.unwrap = () => e._zod.def.innerType;
});
function vd(e) {
  return new zd({
    type: "readonly",
    innerType: e
  });
}
var Sd = /* @__PURE__ */ f("ZodLazy", (e, t) => {
  Ws.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Fr(e, n, r, o), e.unwrap = () => e._zod.def.getter();
});
function L(e) {
  return new Sd({
    type: "lazy",
    getter: e
  });
}
var Ed = /* @__PURE__ */ f("ZodCustom", (e, t) => {
  Ys.init(e, t), O.init(e, t), e._zod.processJSONSchema = (n, r, o) => Er(e, n, r, o);
});
function Id(e, t = {}) {
  return Ma(Ed, e, t);
}
function kd(e, t) {
  return Za(e, t);
}

// ../core-model/src/models/BaseModel.ts
var de = /* @__PURE__ */ ((o) => (o.APP = "app", o.LOGIC = "logic", o.DATA = "data", o.TEST_SUITE = "testSuite", o))(de || {}), Vr = p().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
  message: "ID must be a valid slug (lowercase letters, numbers, hyphens only)"
}), mh = h({
  id: Vr.optional().default(() => _n()),
  modelType: Zc(de),
  label: p(),
  description: p()
});

// ../core-model/src/models/Json.ts
var Q = L(
  () => q([
    p(),
    v(),
    E(),
    Dc(),
    b(Q),
    A(p(), Q.optional())
  ])
);

// ../core-model/src/models/TestSuiteModel.ts
var Cd = h({
  type: p(),
  code: p().optional(),
  fields: A(p(), Z()).optional()
}), Vc = h({
  id: p(),
  label: p(),
  description: p().optional(),
  group: p().optional(),
  input: A(p(), Z()).optional(),
  expectedOutput: A(p(), Z()).optional(),
  expectsError: E().optional(),
  expectedError: Cd.optional()
});
var Ad = h({
  id: p(),
  label: p(),
  modelType: p().default("testSuite"),
  description: p().optional(),
  testCases: b(Vc)
}), xh = h({
  id: p(),
  label: p(),
  modelType: z("testSuite").default("testSuite"),
  description: p().optional(),
  testCases: b(Vc)
}).refine(
  (e) => {
    let t = e.testCases.map((n) => n.id);
    return new Set(t).size === t.length;
  },
  {
    message: "Test case ids must be unique within a suite",
    path: ["testCases"]
  }
), Th = Br(Ad, {
  target: "draft-07"
});

// ../core-model/src/models/LogicModel.ts
var Jc = "start";
var Gc = "decision-table";
function Kc(e) {
  return e.type === Gc;
}
function rt(e, t) {
  return { ...e, id: t, type: Jc };
}
var kh = Object.freeze([]);
var Ch = Object.freeze([]);

// ../core-model/src/models/TypeModelSchema.ts
var Ur = N(["SINGLE", "LIST", "MAP"]), Wc = N(["ERROR", "WARN", "INFO"]), Nd = N(["options", "range", "length"]), Jr = h({
  constraint: Nd,
  severity: Wc,
  message: p().min(1, "Message is required")
}), Pd = Jr.extend({
  constraint: z("options"),
  options: b(p())
}), Yc = Jr.extend({
  constraint: z("range"),
  min: v().optional(),
  max: v().optional()
}).refine((e) => e.min !== void 0 || e.max !== void 0, {
  message: "RangeConstraint requires min and/or max"
}).refine(
  (e) => e.min === void 0 || e.max === void 0 || e.min <= e.max,
  { message: "RangeConstraint min must be less than or equal to max" }
), qc = Jr.extend({
  constraint: z("length"),
  min: v().int().nonnegative().optional(),
  max: v().int().nonnegative().optional()
}).refine((e) => e.min !== void 0 || e.max !== void 0, {
  message: "LengthConstraint requires min and/or max"
}).refine(
  (e) => e.min === void 0 || e.max === void 0 || e.min <= e.max,
  { message: "LengthConstraint min must be less than or equal to max" }
), Gr = ie("constraint", [
  Pd,
  Yc,
  qc
]), Ld = ie("constraint", [
  Yc,
  qc
]), Gt = A(p(), Q).optional(), Dd = N(["SINGLE", "MULTIPLE"]), ot = h({
  kind: z("AnyType"),
  name: p().min(1, "Name is required"),
  description: p().default(""),
  cardinality: Dd,
  defaultValue: Q.optional(),
  technicalDetails: p().optional(),
  metadata: Gt
}), Bh = N([
  "SimpleType",
  "Structure",
  "TypeAlias",
  "Choice",
  "AnyType"
]), Md = h({
  kind: z("SimpleType"),
  // Stable node ID (ENG-2384). Never minted for built-ins, but tolerated so a
  // schema parse round-trip does not strip one that content carries.
  id: p().optional(),
  name: p().min(1, "Name is required"),
  description: p().min(1, "Description is required"),
  cardinality: Ur,
  defaultValue: Q.optional(),
  typeConstraints: b(Gr).optional(),
  technicalDetails: p().optional(),
  metadata: Gt
}), Kr = h({
  // Stable node ID (ENG-2384). Optional so legacy id-less content still parses.
  id: p().optional(),
  name: p().min(1, "Name is required"),
  description: p().default(""),
  // Description is optional for user-created types
  cardinality: Ur,
  typeRef: p().min(1, "TypeRef is required"),
  defaultValue: Q.optional(),
  technicalDetails: p().optional(),
  metadata: Gt
}), Hc = Kr.extend({
  kind: z("TypeAlias"),
  typeConstraints: b(Ld).optional()
}), Wr = ["text", "number"], Xc = Kr.extend({
  kind: z("Choice"),
  typeRef: N(Wr),
  options: b(p()),
  severity: Wc.optional(),
  message: p().optional()
}), Zd = Kr.extend({
  kind: z("TypeAlias"),
  typeConstraints: b(Gr).optional()
}), Kt = Hc.extend({
  description: p()
  // Override: empty string allowed for inline types
}), Wt = Xc.extend({
  description: p()
  // Override: empty string allowed for inline types
}), Qc = Zd.extend({
  description: p()
  // Override: empty string allowed for inline types
}), jd = q([
  p().min(1, "Type reference is required"),
  Kt,
  Wt,
  ot
]), Fd = h({
  // Stable node ID (ENG-2384). Optional so legacy id-less content still parses.
  id: p().optional(),
  name: p().min(1, "Name is required"),
  description: p().default(""),
  // Description is optional for user-created fields
  type: jd,
  isOptional: E().optional(),
  // Veritas 1.0's `T | null` (ENG-5538). Absent means the field cannot be null.
  isNullable: E().optional(),
  // Compliance/documentation metadata (TypeMetadata). Loosely typed here —
  // the semantic shape lives on the TS interface; declaring it keeps schema
  // round-trips from stripping it and makes it visible to schema-derived
  // tooling (model-compare). ENG-1962.
  metadata: A(p(), Q).optional()
}), Bd = h({
  kind: z("Structure"),
  // Stable node ID (ENG-2384). Optional so legacy id-less content still parses.
  id: p().optional(),
  name: p().min(1, "Name is required"),
  description: p().default(""),
  // Description is optional for user-created types
  cardinality: Ur,
  fields: b(Fd),
  typeConstraints: b(Gr).optional(),
  technicalDetails: p().optional(),
  metadata: Gt,
  // Exception marker (`as Error`, ENG-2691). Optional so an absent flag
  // reads as `false` on every existing structure.
  isException: E().optional()
}), Vd = ie("kind", [
  Md,
  Hc,
  Xc,
  Bd,
  ot
]), Vh = h({
  id: Vr.optional(),
  label: p().min(1, "Label is required"),
  description: p().optional(),
  modelType: z("data"),
  types: b(Vd).refine((e) => e.every((t) => t.kind !== "AnyType"), {
    message: "AnyType cannot be a top-level type. Use it inline only."
  }),
  x: v().optional().default(0),
  y: v().optional().default(0)
});

// ../core-model/src/models/LogicModelSchema.ts
var qr = h({
  isList: E().optional().describe("Indicates if the type represents a list/array"),
  type: p().describe(
    "The data type (e.g., string, number, boolean, date, datetime, enum)"
  ),
  required: E().optional().describe("Whether this parameter is required"),
  description: p().optional().describe("Human-readable description of the field"),
  defaultValue: Q.optional().describe("Default value for the field"),
  options: b(p()).optional().describe(
    "Available options for enum-like types to restrict values to a limited set."
  )
}).describe("Schema definition for a type with optional metadata"), Ud = qr.omit({ required: !0 }), nu = h({
  input: A(p(), qr),
  output: A(p(), qr),
  declarations: A(p(), Ud).optional().describe("Local variable declarations derived from the logic flow.")
}), Jd = q([
  p().min(1, "Type reference is required"),
  Kt,
  Wt,
  ot
]), ru = q([
  p().min(1, "Type reference is required"),
  Kt,
  Wt,
  ot,
  Qc
]), Yt = h({
  /** Stable identity that survives roundtrip conversions */
  id: p().optional(),
  /** Element identifier (variable name) */
  name: p().min(1, "Name is required"),
  /** Human-readable explanation of what this element represents */
  description: p(),
  /** Type reference: either a type name (string) OR an inline TypeAlias (object) */
  type: Jd,
  /**
   * Whether the element can be omitted (defaults to false = required). On an
   * output it is Veritas 1.0's `name?: T` — see {@link outputTypedElementSchema}.
   */
  isOptional: E().optional(),
  /** Whether the element can hold `null`: Veritas 1.0's `T | null` (ENG-5538). */
  isNullable: E().optional()
}), ou = Yt.extend({}), iu = h({
  /** Input parameters for the blueprint */
  input: b(Yt),
  /** Output values returned by the blueprint */
  output: b(ou),
  /** Local variable declarations */
  declarations: b(Yt).optional()
}), eu = Yt.extend({
  type: ru
}), Gd = ou.extend({
  type: ru
}), Kd = iu.extend({
  input: b(eu),
  output: b(Gd),
  declarations: b(eu).optional()
}), Hr = q([
  iu,
  nu
]), Wd = q([
  Kd,
  nu
]), Yr = h({
  target: p(),
  expression: p()
}), Yd = q([
  h({
    wildcard: z(!0),
    value: Jt().optional()
  }),
  h({
    wildcard: Jt().optional(),
    value: p()
  })
]), qd = h({
  // The row's own identifier (ENG-4333). The schema MUST know the field: a key
  // it does not know is stripped by the canonical write, so the identifier the
  // text carried would be gone on the next save (design Q5). Optional, because
  // a table nobody has written since this design has none (design D5).
  id: p().optional(),
  cells: b(Yd)
}), Hd = h({
  target: p()
}), tu = h({
  id: p(),
  type: z("catch"),
  label: p(),
  description: p().optional(),
  disable: E().optional(),
  children: b(L(() => j)),
  /** The name the caught exception binds to, for the clause body only. */
  variable: p(),
  /** An exact exception type name, or the literal `'any'` for the catch-all. */
  exceptionType: p()
}), Xd = h({
  id: p(),
  type: z("hidden-start"),
  disable: E().optional(),
  children: b(L(() => j)),
  // Accepts both legacy DataContract and new TypedElementDataContract formats
  variables: Hr
}), Qd = h({
  id: p(),
  type: z("start"),
  disable: E().optional(),
  children: b(L(() => j)),
  // Accepts both legacy DataContract and new TypedElementDataContract formats
  variables: Hr
}), j = ie("type", [
  Xd,
  Qd,
  // -------------------------------------------------------------------------
  // AssignmentNode: MetadataNode only (no SuccessorNode)
  // -------------------------------------------------------------------------
  // Sequential operation that sets variable values. No children.
  h({
    id: p(),
    type: z("assign"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    // --- Legacy field (backward compatibility) ---
    children: b(L(() => j)).optional(),
    // --- Core fields ---
    compartments: b(Yr)
  }),
  // -------------------------------------------------------------------------
  // DecisionNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // Branching node that evaluates conditions and routes execution.
  h({
    id: p(),
    type: z("decision"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    children: b(L(() => j)),
    expression: p()
  }),
  // -------------------------------------------------------------------------
  // DecisionTableNode: MetadataNode only (no SuccessorNode)
  // -------------------------------------------------------------------------
  // First-class grid decision that mirrors the Veritas table AST shape.
  h({
    id: p(),
    type: z("decision-table"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    policy: p(),
    inputs: b(p()),
    outputs: b(Hd),
    rows: b(qd)
  }),
  // -------------------------------------------------------------------------
  // ConditionNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // A branch within a DecisionNode that executes when its condition is true.
  h({
    id: p(),
    type: z("condition"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    children: b(L(() => j)),
    when: p()
  }),
  // -------------------------------------------------------------------------
  // ElseNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // Default branch in a DecisionNode (executes when no conditions match).
  h({
    id: p(),
    type: z("else"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    children: b(L(() => j))
  }),
  // -------------------------------------------------------------------------
  // ReturnNode: MetadataNode only (Terminal Node)
  // -------------------------------------------------------------------------
  // Exits the logic flow and returns control.
  h({
    id: p(),
    type: z("return"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    // --- Legacy field (backward compatibility) ---
    children: b(L(() => j)).optional()
  }),
  // -------------------------------------------------------------------------
  // ExitLoopNode: MetadataNode only (Terminal Node)
  // -------------------------------------------------------------------------
  // Breaks out of the current loop.
  h({
    id: p(),
    type: z("exit-loop"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    // --- Legacy field (backward compatibility) ---
    children: b(L(() => j)).optional()
  }),
  // -------------------------------------------------------------------------
  // ContinueLoopNode: MetadataNode only (Terminal Node)
  // -------------------------------------------------------------------------
  // Continues to the next iteration of the current loop.
  h({
    id: p(),
    type: z("continue-loop"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    // --- Legacy field (backward compatibility) ---
    children: b(L(() => j)).optional()
  }),
  // -------------------------------------------------------------------------
  // ErrorNode: MetadataNode only (Terminal Node)
  // -------------------------------------------------------------------------
  // Terminates the flow with an error.
  h({
    id: p(),
    type: z("error"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    // --- Legacy field (backward compatibility) ---
    children: b(L(() => j)).optional(),
    // --- Core fields ---
    errorCode: p(),
    // Absent: a raise written with no message, which uses its label
    // (ENG-6603). `''` is a message that is not filled in yet.
    errorMessage: p().optional(),
    // --- Typed throw (ENG-2693) ---
    // `exceptionType` names the exception; `fields` holds the inline literal's
    // field expressions. Both optional: a model written before ENG-2693 has
    // neither, and the runtime then reports the built-in `Error`.
    exceptionType: p().optional(),
    fields: A(p(), p()).optional()
  }),
  // -------------------------------------------------------------------------
  // ForEachLoopNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // Iterates over a collection.
  h({
    id: p(),
    type: z("for-each-loop"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    children: b(L(() => j)),
    expression: p(),
    itemVariable: p(),
    counterVariable: p().optional()
  }),
  // -------------------------------------------------------------------------
  // ForLoopNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // C-style for loop with initialization, condition, and increment.
  h({
    id: p(),
    type: z("for-loop"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    children: b(L(() => j)),
    initialization: Yr,
    condition: p(),
    iteration: Yr
  }),
  // -------------------------------------------------------------------------
  // WhileLoopNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // Condition-based loop that continues while a condition is true.
  h({
    id: p(),
    type: z("while-loop"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    children: b(L(() => j)),
    condition: p()
  }),
  // -------------------------------------------------------------------------
  // CallLogicNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // Calls another logic flow as a subroutine.
  h({
    id: p(),
    type: z("call"),
    label: p(),
    description: p().optional(),
    disable: E().optional(),
    children: b(L(() => j)),
    // Target blueprint reference
    modelRef: h({
      modelName: p().describe("Name of the target blueprint"),
      appName: p().optional().describe("App name (optional, defaults to current app)")
    }).optional(),
    // Input mappings: { paramName: expression } - maps caller expressions to callee inputs
    inputs: A(p(), p()).optional().describe("Maps parameter names to caller expressions"),
    // Variable name to store the result of the call
    resultVariable: p().optional().describe("Variable name to store the call result")
  }),
  // -------------------------------------------------------------------------
  // CatchClauseNode: MetadataNode + SuccessorNode (LogicBranch)
  // -------------------------------------------------------------------------
  // One handler on a section (ENG-2699). Reached only through its section's
  // `catches`, exactly as `condition` is reached through a decision's `cases`.
  tu,
  // -------------------------------------------------------------------------
  // BoxLogicNode: SuccessorNode only (no MetadataNode)
  // -------------------------------------------------------------------------
  // Visual grouping container with label and description.
  h({
    id: p(),
    type: z("box"),
    label: p().optional(),
    // A switched-off section (Veritas 1.0 `disabled section`, ENG-5538). Every
    // other step had the key already; without it a parse dropped the mark.
    disable: E().optional(),
    children: b(L(() => j)),
    description: p().optional(),
    // OPTIONAL and absent when the section has no handlers, so a document
    // written before ENG-2699 parses and re-serializes byte-identically.
    catches: b(L(() => tu)).optional()
  })
]), ef = h({
  children: b(L(() => j)),
  // Accepts both legacy DataContract and new TypedElementDataContract formats
  variables: Hr,
  // The declared name of the function (Veritas 1.0, ENG-5546), when it is
  // not the slug of the label.
  functionName: p().optional()
}), tf = h({
  id: p().optional(),
  type: N(["start", "hidden-start"]).optional(),
  disable: E().optional(),
  children: b(L(() => j)),
  variables: Wd,
  functionName: p().optional()
}), nf = h({
  id: p(),
  label: p(),
  description: p(),
  expressionLanguage: p(),
  logicFlow: ef,
  modelType: z("logic"),
  role: N(["main"]).nullable().optional()
}), Wh = nf.extend({
  logicFlow: q([
    tf,
    L(() => j)
  ])
});

// ../core-model/src/models/decision-table-addressing.ts
function su(e, t) {
  return {
    ...e,
    firedRows: e.firedRows.map(({ rowId: n, ...r }) => {
      let o = t[r.rowIndex]?.id;
      return o ? { ...r, rowId: o } : r;
    })
  };
}

// ../core-model/src/models/NodeTraceSchema.ts
var sf = N(["exit", "iteration", "throw", "catch"]).describe("The type of event that occurred at this trace point."), af = h({
  type: p().optional().describe("The exception type name, e.g. `MissingData` or `Error`."),
  fields: A(p(), Z()).optional().describe("The evaluated payload, keyed by field name."),
  detail: p().optional().describe("The human-readable message of the failure.")
}).describe("The exception a `throw` raised or a `catch` clause took."), cf = h({
  modelId: p().describe("The blueprint the `throw` node belongs to."),
  nodeId: p().describe("The id of the `throw` node."),
  callDepth: v().describe("The call depth the `throw` was raised at (0 for the root).")
}).describe("The throw site the exception on a `catch` entry unwound from."), uf = h({
  // Full snapshot or patch
  type: N(["full", "patch"]).default("full").optional(),
  // For full snapshots: complete variables
  variables: A(p(), Z()).describe("A set of variables for the data context at this moment."),
  // For patches: JSON Patch operations
  patch: b(
    h({
      op: N(["add", "remove", "replace", "move", "copy", "test"]),
      path: p(),
      value: Z().optional(),
      from: p().optional()
    })
  ).optional()
}).describe(
  "A snapshot of the data context variables at a specific point in the trace."
), lf = h({
  policy: p().describe("The table's match policy (only 'first' is executable today)."),
  firedRows: b(
    h({
      rowIndex: v().describe(
        "The row's ordinal in the model's rows[] \u2014 the primary address."
      ),
      rowId: p().optional().describe(
        "The fired row's own identifier, when the row that ran had one (ENG-4338, design R-CSM-4). A durable address: the ordinal moves when the table is edited, the identifier does not. Absent on a row without an id and on every run recorded before this field existed, so a reader falls back to rowIndex."
      ),
      matchedInputCols: b(v()).describe(
        "Absolute indices (0..inputs-1) of the non-wildcard input cells that held."
      ),
      firedOutputCols: b(v()).describe(
        "Absolute indices (inputs..inputs+outputs-1) of the output cells that were assigned."
      ),
      inputTuple: A(p(), Z()).optional().describe("The evaluated input values, for tooltips.")
    })
  ).describe(
    "The rows that fired. Empty only in runs recorded before ENG-3534 (ran, no match); a table that matches no row now writes no entry."
  )
}).describe(
  "Records which decision-table rows/cells fired during this node evaluation."
), pf = h({
  id: p(),
  modelId: p(),
  callDepth: v().default(0).describe(
    "The call depth of this trace entry (0 for root, incremented for nested model calls). Used with modelId to disambiguate recursive calls."
  ),
  nodeId: p().describe("The unique identifier for the node in the trace."),
  event: sf,
  timestamp: v().describe("Timestamp when the trace entry was logged."),
  iteration: v().optional().describe("The loop iteration index for loop-based events."),
  dataContext: uf.optional().describe(
    "Snapshot of the data context at the moment of this event."
  ),
  error: Ut().optional().describe("The error information."),
  duration: v().optional().describe("Duration of the node execution in milliseconds."),
  decisionTable: lf.optional().describe(
    "For decision-table nodes: which rows/cells fired during this evaluation."
  ),
  exception: af.optional().describe(
    "For `throw` and `catch` events: the exception raised or taken."
  ),
  unwoundFrom: cf.optional().describe(
    "For `catch` events: the throw site the exception unwound from."
  )
}).describe("A single entry in the flat trace log."), Ab = h({
  trace: b(pf).default([]).describe("Array of trace entries for this execution."),
  totalDuration: v().default(0).describe("The total duration of the trace"),
  valueFormat: z("tagged").optional().describe(
    'Legacy, and read rather than written: no producer sets this any more. It is what the Veritas adapter wrote while it left \xA714.2 tagged values in the trace \u2014 {"type":"number","value":"12.50"} rather than 12.5 \u2014 so every run stored in that period says so itself, and a reader can still decode one. Declared here so that parsing a stored trace through this schema does not strip the one field that says what it holds.'
  )
}).describe(
  "The complete tracing schema, including trace entries with inline data contexts."
);

// ../core-common/src/logger/logger.ts
var it = {
  debug: 1,
  info: 2,
  warn: 3,
  error: 4,
  none: 5
}, au = () => {
  if (typeof process < "u" && process.env) {
    let e = process.env.LOG_LEVEL;
    return e && it[e] ? e : "debug";
  }
  return "error";
}, Xr = class e {
  logLevel;
  context;
  constructor(t, n = {}) {
    this.logLevel = t || au(), this.context = n;
  }
  setLogLevel(t) {
    this.logLevel = t;
  }
  getLogLevel() {
    return this.logLevel;
  }
  isLogLevelActive(t) {
    return it[this.logLevel] <= it[t];
  }
  formatMessage(t, n) {
    let o = `[${(/* @__PURE__ */ new Date()).toISOString()}] [${t}]`;
    return Object.keys(this.context).length > 0 ? [o, this.context, ...n] : [o, ...n];
  }
  debug(...t) {
    this.isLogLevelActive("debug") && console.debug(...this.formatMessage("DEBUG", t));
  }
  info(...t) {
    this.isLogLevelActive("info") && console.info(...this.formatMessage("INFO", t));
  }
  warn(...t) {
    this.isLogLevelActive("warn") && console.warn(...this.formatMessage("WARN", t));
  }
  error(...t) {
    this.isLogLevelActive("error") && console.error(...this.formatMessage("ERROR", t));
  }
  child(t) {
    return new e(this.logLevel, { ...this.context, ...t });
  }
}, Qr = class e {
  winstonLogger;
  logLevel;
  context;
  constructor(t, n, r = {}) {
    this.winstonLogger = t, this.logLevel = n || au(), this.context = r;
  }
  setLogLevel(t) {
    this.logLevel = t, this.winstonLogger.level = t;
  }
  getLogLevel() {
    return this.logLevel;
  }
  isLogLevelActive(t) {
    return it[this.logLevel] <= it[t];
  }
  logWithContext(t, n) {
    let r = n.length === 1 && typeof n[0] == "string" ? n[0] : n.map(
      (o) => typeof o == "object" ? JSON.stringify(o) : String(o)
    ).join(" ");
    this.winstonLogger[t]({
      message: r,
      ...this.context,
      data: n.length > 1 ? n : void 0
    });
  }
  debug(...t) {
    this.isLogLevelActive("debug") && this.logWithContext("debug", t);
  }
  info(...t) {
    this.isLogLevelActive("info") && this.logWithContext("info", t);
  }
  warn(...t) {
    this.isLogLevelActive("warn") && this.logWithContext("warn", t);
  }
  error(...t) {
    this.isLogLevelActive("error") && this.logWithContext("error", t);
  }
  child(t) {
    return new e(this.winstonLogger, this.logLevel, {
      ...this.context,
      ...t
    });
  }
}, eo = class e {
  /**
   * Create a console-based logger suitable for browser and Node.js environments
   */
  static createConsoleLogger(t, n) {
    return new Xr(t, n);
  }
  /**
   * Create a Winston-based logger for server-side applications
   * Requires winston to be installed and passed as parameter
   */
  static createWinstonLogger(t, n, r) {
    return new Qr(t, n, r);
  }
  /**
   * Create logger based on environment detection
   */
  static createLogger(t, n, r) {
    let o = typeof process < "u" && typeof process.versions == "object" && process.versions !== null && "node" in process.versions;
    return t && o ? e.createWinstonLogger(
      t,
      n,
      r
    ) : e.createConsoleLogger(n, r);
  }
}, df = eo.createConsoleLogger();

// ../core-model/src/models/TypeModel.ts
function fe(e, t, n) {
  return {
    kind: "SimpleType",
    name: e,
    description: t,
    cardinality: n?.cardinality ?? "SINGLE",
    defaultValue: n?.defaultValue,
    typeConstraints: n?.typeConstraints,
    technicalDetails: n?.technicalDetails
  };
}
function cu(e, t, n, r) {
  return {
    kind: "TypeAlias",
    ...r?.id ? { id: r.id } : {},
    name: e,
    typeRef: t,
    description: n ?? "",
    cardinality: r?.cardinality ?? "SINGLE",
    defaultValue: r?.defaultValue,
    typeConstraints: r?.typeConstraints
  };
}
function to(e, t, n, r) {
  return {
    ...r?.id ? { id: r.id } : {},
    name: e,
    type: t,
    description: n,
    isOptional: r?.isOptional,
    ...r?.isNullable === !0 ? { isNullable: !0 } : {}
  };
}
function uu(e, t, n, r) {
  return {
    kind: "Structure",
    ...r?.id ? { id: r.id } : {},
    name: e,
    description: t,
    cardinality: r?.cardinality ?? "SINGLE",
    fields: n,
    typeConstraints: r?.typeConstraints,
    ...r?.isException ? { isException: !0 } : {}
  };
}
var lu = "message";
function pu() {
  return to(
    lu,
    "text",
    "What went wrong, in plain words"
  );
}

// ../../node_modules/.pnpm/fast-json-patch@3.1.1_patch_hash=85066d14a0b26c02e8d1a2773a4c3e7659f554286a90a17005cdf74e8f5f0b77/node_modules/fast-json-patch/module/core.mjs
var no = {};
hn(no, {
  JsonPatchError: () => D,
  _areEquals: () => ct,
  applyOperation: () => we,
  applyPatch: () => nn,
  applyReducer: () => xf,
  deepClone: () => hf,
  getValueByPointer: () => en,
  validate: () => fu,
  validator: () => tn
});

// ../../node_modules/.pnpm/fast-json-patch@3.1.1_patch_hash=85066d14a0b26c02e8d1a2773a4c3e7659f554286a90a17005cdf74e8f5f0b77/node_modules/fast-json-patch/module/helpers.mjs
var gf = /* @__PURE__ */ (function() {
  var e = function(t, n) {
    return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(r, o) {
      r.__proto__ = o;
    } || function(r, o) {
      for (var i in o) o.hasOwnProperty(i) && (r[i] = o[i]);
    }, e(t, n);
  };
  return function(t, n) {
    e(t, n);
    function r() {
      this.constructor = t;
    }
    t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
  };
})(), yf = Object.prototype.hasOwnProperty;
function Ht(e, t) {
  return yf.call(e, t);
}
function Xt(e) {
  if (Array.isArray(e)) {
    for (var t = new Array(e.length), n = 0; n < t.length; n++)
      t[n] = "" + n;
    return t;
  }
  if (Object.keys)
    return Object.keys(e);
  var r = [];
  for (var o in e)
    Ht(e, o) && r.push(o);
  return r;
}
function U(e) {
  switch (typeof e) {
    case "object":
      return JSON.parse(JSON.stringify(e));
    //Faster than ES5 clone - http://jsperf.com/deep-cloning-of-objects/5
    case "undefined":
      return null;
    //this is how JSON.stringify behaves for array items
    default:
      return e;
  }
}
function Qt(e) {
  for (var t = 0, n = e.length, r; t < n; ) {
    if (r = e.charCodeAt(t), r >= 48 && r <= 57) {
      t++;
      continue;
    }
    return !1;
  }
  return !0;
}
function se(e) {
  return e.indexOf("/") === -1 && e.indexOf("~") === -1 ? e : e.replace(/~/g, "~0").replace(/\//g, "~1");
}
function st(e) {
  return e.replace(/~1/g, "/").replace(/~0/g, "~");
}
function qt(e) {
  if (e === void 0)
    return !0;
  if (e) {
    if (Array.isArray(e)) {
      for (var t = 0, n = e.length; t < n; t++)
        if (qt(e[t]))
          return !0;
    } else if (typeof e == "object") {
      for (var r = Xt(e), o = r.length, i = 0; i < o; i++)
        if (qt(e[r[i]]))
          return !0;
    }
  }
  return !1;
}
function du(e, t) {
  var n = [e];
  for (var r in t) {
    var o = typeof t[r] == "object" ? JSON.stringify(t[r], null, 2) : t[r];
    typeof o < "u" && n.push(r + ": " + o);
  }
  return n.join(`
`);
}
var at = (
  /** @class */
  (function(e) {
    gf(t, e);
    function t(n, r, o, i, s) {
      var a = this.constructor, c = e.call(this, du(n, { name: r, index: o, operation: i, tree: s })) || this;
      return c.name = r, c.index = o, c.operation = i, c.tree = s, Object.setPrototypeOf(c, a.prototype), c.message = du(n, { name: r, index: o, operation: i, tree: s }), c;
    }
    return t;
  })(Error)
);

// ../../node_modules/.pnpm/fast-json-patch@3.1.1_patch_hash=85066d14a0b26c02e8d1a2773a4c3e7659f554286a90a17005cdf74e8f5f0b77/node_modules/fast-json-patch/module/core.mjs
var D = at, hf = U, Pe = {
  add: function(e, t, n) {
    return e[t] = this.value, { newDocument: n };
  },
  remove: function(e, t, n) {
    var r = e[t];
    return delete e[t], { newDocument: n, removed: r };
  },
  replace: function(e, t, n) {
    var r = e[t];
    return e[t] = this.value, { newDocument: n, removed: r };
  },
  move: function(e, t, n) {
    var r = en(n, this.path);
    r && (r = U(r));
    var o = we(n, { op: "remove", path: this.from }).removed;
    return we(n, { op: "add", path: this.path, value: o }), { newDocument: n, removed: r };
  },
  copy: function(e, t, n) {
    var r = en(n, this.from);
    return we(n, { op: "add", path: this.path, value: U(r) }), { newDocument: n };
  },
  test: function(e, t, n) {
    return { newDocument: n, test: ct(e[t], this.value) };
  },
  _get: function(e, t, n) {
    return this.value = e[t], { newDocument: n };
  }
}, bf = {
  add: function(e, t, n) {
    return Qt(t) ? e.splice(t, 0, this.value) : e[t] = this.value, { newDocument: n, index: t };
  },
  remove: function(e, t, n) {
    var r = e.splice(t, 1);
    return { newDocument: n, removed: r[0] };
  },
  replace: function(e, t, n) {
    var r = e[t];
    return e[t] = this.value, { newDocument: n, removed: r };
  },
  move: Pe.move,
  copy: Pe.copy,
  test: Pe.test,
  _get: Pe._get
};
function en(e, t) {
  if (t == "")
    return e;
  var n = { op: "_get", path: t };
  return we(e, n), n.value;
}
function we(e, t, n, r, o, i) {
  if (n === void 0 && (n = !1), r === void 0 && (r = !0), o === void 0 && (o = !0), i === void 0 && (i = 0), n && (typeof n == "function" ? n(t, 0, e, t.path) : tn(t, 0)), t.path === "") {
    var s = { newDocument: e };
    if (t.op === "add")
      return s.newDocument = t.value, s;
    if (t.op === "replace")
      return s.newDocument = t.value, s.removed = e, s;
    if (t.op === "move" || t.op === "copy")
      return s.newDocument = en(e, t.from), t.op === "move" && (s.removed = e), s;
    if (t.op === "test") {
      if (s.test = ct(e, t.value), s.test === !1)
        throw new D("Test operation failed", "TEST_OPERATION_FAILED", i, t, e);
      return s.newDocument = e, s;
    } else {
      if (t.op === "remove")
        return s.removed = e, s.newDocument = null, s;
      if (t.op === "_get")
        return t.value = e, s;
      if (n)
        throw new D("Operation `op` property is not one of operations defined in RFC-6902", "OPERATION_OP_INVALID", i, t, e);
      return s;
    }
  } else {
    r || (e = U(e));
    var a = t.path || "", c = a.split("/"), l = e, u = 1, d = c.length, m = void 0, g = void 0, y = void 0;
    for (typeof n == "function" ? y = n : y = tn; ; ) {
      if (g = c[u], g && g.indexOf("~") != -1 && (g = st(g)), o && (g == "__proto__" || g == "prototype" && u > 0 && c[u - 1] == "constructor"))
        throw new TypeError("JSON-Patch: modifying `__proto__` or `constructor/prototype` prop is banned for security reasons, if this was on purpose, please set `banPrototypeModifications` flag false and pass it to this function. More info in fast-json-patch README");
      if (n && m === void 0 && (l[g] === void 0 ? m = c.slice(0, u).join("/") : u == d - 1 && (m = t.path), m !== void 0 && y(t, 0, e, m)), u++, Array.isArray(l)) {
        if (g === "-")
          g = l.length;
        else {
          if (n && !Qt(g))
            throw new D("Expected an unsigned base-10 integer value, making the new referenced value the array element with the zero-based index", "OPERATION_PATH_ILLEGAL_ARRAY_INDEX", i, t, e);
          Qt(g) && (g = ~~g);
        }
        if (u >= d) {
          if (n && t.op === "add" && g > l.length)
            throw new D("The specified index MUST NOT be greater than the number of elements in the array", "OPERATION_VALUE_OUT_OF_BOUNDS", i, t, e);
          var s = bf[t.op].call(t, l, g, e);
          if (s.test === !1)
            throw new D("Test operation failed", "TEST_OPERATION_FAILED", i, t, e);
          return s;
        }
      } else if (u >= d) {
        var s = Pe[t.op].call(t, l, g, e);
        if (s.test === !1)
          throw new D("Test operation failed", "TEST_OPERATION_FAILED", i, t, e);
        return s;
      }
      if (l = l[g], n && u < d && (!l || typeof l != "object"))
        throw new D("Cannot perform operation at the desired path", "OPERATION_PATH_UNRESOLVABLE", i, t, e);
    }
  }
}
function nn(e, t, n, r, o) {
  if (r === void 0 && (r = !0), o === void 0 && (o = !0), n && !Array.isArray(t))
    throw new D("Patch sequence must be an array", "SEQUENCE_NOT_AN_ARRAY");
  r || (e = U(e));
  for (var i = new Array(t.length), s = 0, a = t.length; s < a; s++)
    i[s] = we(e, t[s], n, !0, o, s), e = i[s].newDocument;
  return i.newDocument = e, i;
}
function xf(e, t, n) {
  var r = we(e, t);
  if (r.test === !1)
    throw new D("Test operation failed", "TEST_OPERATION_FAILED", n, t, e);
  return r.newDocument;
}
function tn(e, t, n, r) {
  if (typeof e != "object" || e === null || Array.isArray(e))
    throw new D("Operation is not an object", "OPERATION_NOT_AN_OBJECT", t, e, n);
  if (Pe[e.op]) {
    if (typeof e.path != "string")
      throw new D("Operation `path` property is not a string", "OPERATION_PATH_INVALID", t, e, n);
    if (e.path.indexOf("/") !== 0 && e.path.length > 0)
      throw new D('Operation `path` property must start with "/"', "OPERATION_PATH_INVALID", t, e, n);
    if ((e.op === "move" || e.op === "copy") && typeof e.from != "string")
      throw new D("Operation `from` property is not present (applicable in `move` and `copy` operations)", "OPERATION_FROM_REQUIRED", t, e, n);
    if ((e.op === "add" || e.op === "replace" || e.op === "test") && e.value === void 0)
      throw new D("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)", "OPERATION_VALUE_REQUIRED", t, e, n);
    if ((e.op === "add" || e.op === "replace" || e.op === "test") && qt(e.value))
      throw new D("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)", "OPERATION_VALUE_CANNOT_CONTAIN_UNDEFINED", t, e, n);
    if (n) {
      if (e.op == "add") {
        var o = e.path.split("/").length, i = r.split("/").length;
        if (o !== i + 1 && o !== i)
          throw new D("Cannot perform an `add` operation at the desired path", "OPERATION_PATH_CANNOT_ADD", t, e, n);
      } else if (e.op === "replace" || e.op === "remove" || e.op === "_get") {
        if (e.path !== r)
          throw new D("Cannot perform the operation at a path that does not exist", "OPERATION_PATH_UNRESOLVABLE", t, e, n);
      } else if (e.op === "move" || e.op === "copy") {
        var s = { op: "_get", path: e.from, value: void 0 }, a = fu([s], n);
        if (a && a.name === "OPERATION_PATH_UNRESOLVABLE")
          throw new D("Cannot perform the operation from a path that does not exist", "OPERATION_FROM_UNRESOLVABLE", t, e, n);
      }
    }
  } else throw new D("Operation `op` property is not one of operations defined in RFC-6902", "OPERATION_OP_INVALID", t, e, n);
}
function fu(e, t, n) {
  try {
    if (!Array.isArray(e))
      throw new D("Patch sequence must be an array", "SEQUENCE_NOT_AN_ARRAY");
    if (t)
      nn(U(t), U(e), n || !0);
    else {
      n = n || tn;
      for (var r = 0; r < e.length; r++)
        n(e[r], r, t, void 0);
    }
  } catch (o) {
    if (o instanceof D)
      return o;
    throw o;
  }
}
function ct(e, t) {
  if (e === t)
    return !0;
  if (e && t && typeof e == "object" && typeof t == "object") {
    var n = Array.isArray(e), r = Array.isArray(t), o, i, s;
    if (n && r) {
      if (i = e.length, i != t.length)
        return !1;
      for (o = i; o-- !== 0; )
        if (!ct(e[o], t[o]))
          return !1;
      return !0;
    }
    if (n != r)
      return !1;
    var a = Object.keys(e);
    if (i = a.length, i !== Object.keys(t).length)
      return !1;
    for (o = i; o-- !== 0; )
      if (!t.hasOwnProperty(a[o]))
        return !1;
    for (o = i; o-- !== 0; )
      if (s = a[o], !ct(e[s], t[s]))
        return !1;
    return !0;
  }
  return e !== e && t !== t;
}

// ../../node_modules/.pnpm/fast-json-patch@3.1.1_patch_hash=85066d14a0b26c02e8d1a2773a4c3e7659f554286a90a17005cdf74e8f5f0b77/node_modules/fast-json-patch/module/duplex.mjs
var so = {};
hn(so, {
  compare: () => If,
  generate: () => ro,
  observe: () => Ef,
  unobserve: () => Sf
});
var oo = /* @__PURE__ */ new WeakMap(), Tf = (
  /** @class */
  /* @__PURE__ */ (function() {
    function e(t) {
      this.observers = /* @__PURE__ */ new Map(), this.obj = t;
    }
    return e;
  })()
), _f = (
  /** @class */
  /* @__PURE__ */ (function() {
    function e(t, n) {
      this.callback = t, this.observer = n;
    }
    return e;
  })()
);
function wf(e) {
  return oo.get(e);
}
function zf(e, t) {
  return e.observers.get(t);
}
function vf(e, t) {
  e.observers.delete(t.callback);
}
function Sf(e, t) {
  t.unobserve();
}
function Ef(e, t) {
  var n = [], r, o = wf(e);
  if (!o)
    o = new Tf(e), oo.set(e, o);
  else {
    var i = zf(o, t);
    r = i && i.observer;
  }
  if (r)
    return r;
  if (r = {}, o.value = U(e), t) {
    r.callback = t, r.next = null;
    var s = function() {
      ro(r);
    }, a = function() {
      clearTimeout(r.next), r.next = setTimeout(s);
    };
    typeof window < "u" && (window.addEventListener("mouseup", a), window.addEventListener("keyup", a), window.addEventListener("mousedown", a), window.addEventListener("keydown", a), window.addEventListener("change", a));
  }
  return r.patches = n, r.object = e, r.unobserve = function() {
    ro(r), clearTimeout(r.next), vf(o, r), typeof window < "u" && (window.removeEventListener("mouseup", a), window.removeEventListener("keyup", a), window.removeEventListener("mousedown", a), window.removeEventListener("keydown", a), window.removeEventListener("change", a));
  }, o.observers.set(t, new _f(t, r)), r;
}
function ro(e, t) {
  t === void 0 && (t = !1);
  var n = oo.get(e.object);
  io(n.value, e.object, e.patches, "", t), e.patches.length && nn(n.value, e.patches);
  var r = e.patches;
  return r.length > 0 && (e.patches = [], e.callback && e.callback(r)), r;
}
function io(e, t, n, r, o) {
  if (t !== e) {
    typeof t.toJSON == "function" && (t = t.toJSON());
    for (var i = Xt(t), s = Xt(e), a = !1, c = !1, l = s.length - 1; l >= 0; l--) {
      var u = s[l], d = e[u];
      if (Ht(t, u) && !(t[u] === void 0 && d !== void 0 && Array.isArray(t) === !1)) {
        var m = t[u];
        typeof d == "object" && d != null && typeof m == "object" && m != null && Array.isArray(d) === Array.isArray(m) ? io(d, m, n, r + "/" + se(u), o) : d !== m && (a = !0, o && n.push({ op: "test", path: r + "/" + se(u), value: U(d) }), n.push({ op: "replace", path: r + "/" + se(u), value: U(m) }));
      } else Array.isArray(e) === Array.isArray(t) ? (o && n.push({ op: "test", path: r + "/" + se(u), value: U(d) }), n.push({ op: "remove", path: r + "/" + se(u) }), c = !0) : (o && n.push({ op: "test", path: r, value: e }), n.push({ op: "replace", path: r, value: t }), a = !0);
    }
    if (!(!c && i.length == s.length))
      for (var l = 0; l < i.length; l++) {
        var u = i[l];
        !Ht(e, u) && t[u] !== void 0 && n.push({ op: "add", path: r + "/" + se(u), value: U(t[u]) });
      }
  }
}
function If(e, t, n) {
  n === void 0 && (n = !1);
  var r = [];
  return io(e, t, r, "", n), r;
}

// ../../node_modules/.pnpm/fast-json-patch@3.1.1_patch_hash=85066d14a0b26c02e8d1a2773a4c3e7659f554286a90a17005cdf74e8f5f0b77/node_modules/fast-json-patch/index.mjs
var kf = Object.assign({}, no, so, {
  JsonPatchError: at,
  deepClone: U,
  escapePathComponent: se,
  unescapePathComponent: st
});

// ../core-model/src/models/tagged-values.ts
var Cf = /* @__PURE__ */ new Set([
  "absent",
  "boolean",
  "number",
  "text",
  "date",
  "datetime",
  "duration",
  "list",
  "record",
  // The Go engine's own spellings.
  "null",
  "bool",
  "string",
  "timestamp",
  "type"
]);
function Af(e) {
  if (e === null || typeof e != "object" || Array.isArray(e))
    return !1;
  let { type: t } = e;
  return typeof t == "string" && Cf.has(t);
}
function ze(e) {
  if (Array.isArray(e)) return e.map(ze);
  if (!Af(e))
    return mu(e) ? Le(e) : e;
  switch (e.type) {
    // A written `absent` is a present name holding nothing, which is what a
    // `null` is here — and what a name nothing wrote is not, because that name
    // has no key. The Go engine's `null` is the value of a `T | null`, and
    // JavaScript holds it as the same `null`.
    case "absent":
    case "null":
      return null;
    case "number": {
      if (typeof e.value != "string") return e.value;
      let t = Number(e.value);
      return Number.isFinite(t) ? t : e.value;
    }
    case "list":
      return Array.isArray(e.value) ? e.value.map(ze) : e.value;
    case "record":
      return mu(e.value) ? Le(e.value) : e.value;
    // text, date, datetime, duration, boolean — already what they are; and
    // the Go engine's string, timestamp, bool and type (the name of a type,
    // as text).
    default:
      return e.value;
  }
}
function Le(e) {
  let t = {};
  for (let [n, r] of Object.entries(e))
    Object.defineProperty(t, n, {
      value: ze(r),
      enumerable: !0,
      writable: !0,
      configurable: !0
    });
  return t;
}
function mu(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}

// ../core-model/src/models/ResourceIdentifier.ts
var ao = h({
  /** Type of marker */
  type: N(["app", "model", "testsuite"]),
  /** Unique identifier for the appId */
  appId: p()
}), Of = ao.extend({
  type: z("app")
}), Rf = ao.extend({
  type: z("model"),
  modelId: p()
}), $f = ao.extend({
  type: z("testsuite"),
  testId: p(),
  modelId: p()
}), gu = ie("type", [
  Of,
  Rf,
  $f
]);

// ../core-model/src/hidden-features.ts
var mx = Object.freeze({
  /** Bounds on types. ENG-5530 (plan 2.3) hides them. */
  bounds: !0,
  /** Value formats. ENG-5531 (plan 2.4) hides them. */
  valueFormats: !0,
  /**
   * The JavaScript and Python code export with the n8n workflows: the exports
   * that use the ES5 path. ENG-5532 (plan 2.5) hides them.
   */
  es5Exports: !0,
  /**
   * The types `time`, `range` and `date-time`, with date arithmetic. ENG-5533
   * (plan 2.6) hid them. ENG-5925 brings `date-time` back, written as the
   * Veritas 1.0 `timestamp`, by the decision of the project owner of
   * 2026-11-30. `time` and `range` stay hidden: they are deferred
   * (`DEFERRED_SIMPLE_TYPES`), so no picker offers them in either state.
   */
  missingDateTypes: !1,
  /**
   * The type `percent` of the standard type library. Veritas 1.0 has no type
   * `percent`, and no print of a project defines it, so the checker refuses
   * it. ENG-5552 (plan 3.8) hides it, by the decision of the project owner of
   * 2026-11-27.
   */
  percentType: !0,
  /**
   * The annotations of a type, a field and an alias: the members of
   * `TypeMetadata` apart from `format` (`aliases`, `pii`, `encrypted`,
   * `dataClassification`, `retention`, `audit`, `deprecated`, `since` and the
   * custom annotations), `technicalDetails`, and the `@defaultValue` of a named
   * type. Veritas 1.0 has no annotations, and the compiler of the pin refuses
   * them. ENG-5814 (plan 4.13) hides them, by the decision of the project
   * owner of 2026-11-26.
   */
  typeMetadata: !0
});

// ../core-model/src/models/stdTypeLib.ts
var hu = cu(
  "percent",
  "number",
  "A ratio per hundred, stored as a fraction (0.5 = 50%)"
);
hu.metadata = { format: { format: "percent" } };
var Nf = "Error", Pf = uu(
  Nf,
  "A failure with a message",
  [
    pu(),
    to("code", "text", "A stable code that names the failure", {
      isOptional: !0
    })
  ],
  { isException: !0 }
), bu = Object.freeze([
  hu,
  Pf
]), Lf = Object.freeze(
  new Map(
    bu.map((e) => [
      e.name,
      Object.freeze(e)
    ])
  )
), bx = Object.freeze(
  bu.map((e) => e.name)
);
function co(e) {
  return Lf.get(e);
}

// ../core-model/src/models/BuiltInTypes.ts
var Mf = Object.freeze(["time", "duration", "range"]), Sx = Object.freeze([
  "time",
  "range",
  "date-time"
]);
var Zf = fe(
  "number",
  "A numeric value (whole numbers or decimals)",
  {
    defaultValue: 0,
    technicalDetails: "IEEE 754 double-precision floating-point. Literal formats: 42, 3.14, -100, 1.2e3, 0xFF (hex), 0b1010 (binary), 1_000_000 (separator). Range: \xB11.7976931348623157e+308. Safe integers: -9007199254740991 to 9007199254740991. Special values: Infinity, -Infinity (NaN not supported)."
  }
), jf = fe(
  "text",
  "Any sequence of characters, words, or sentences",
  {
    defaultValue: "",
    technicalDetails: "UTF-16 encoded string (JavaScript String type). Literal formats: \"Hello\", 'World', `Template ${var}`. Escape sequences: \\n (newline), \\t (tab), \\\" (quote), \\' (apostrophe), \\\\ (backslash), \\uXXXX (unicode)."
  }
), Ff = fe(
  "boolean",
  "A true or false value",
  {
    defaultValue: !1,
    technicalDetails: "Two values: true or false. No truthiness: a condition, and every operand of and/or/not, must be a boolean (write count > 0). Test absence with x is absent."
  }
), Bf = fe(
  "date",
  "A calendar date (e.g., January 15, 2025)",
  {
    technicalDetails: 'Calendar day, ISO 8601 YYYY-MM-DD, no time and no zone. No literal: write date("2025-01-16"); an input typed date needs no constructor. Parts: year_of, month_of (1-12), day_of, weekday_of (1=Monday). Arithmetic: days_between, add_duration, subtract_duration; compare with is_before, is_after, is_same_date.'
  }
), Vf = fe(
  "time",
  "A time of day (e.g., 2:30 PM)",
  {
    technicalDetails: "Not a Veritas value kind. A time of day is read from a datetime with hour_of, minute_of, second_of."
  }
), Uf = fe(
  "date-time",
  "A specific date and time together (e.g., January 15, 2025 at 2:30 PM)",
  {
    technicalDetails: 'An instant, written timestamp in Veritas (ENG-5925). Format: RFC 3339 with seconds and offset, e.g. 2025-01-16T14:30:00+02:00; the engine gives it back in UTC (2025-01-16T12:30:00Z), so the offset is not kept. Compare two with == and <; a - b is a duration; t + duration("1h30m") adds one. Parts in a zone: t.getHours("Europe/Berlin"), getFullYear, getDate, getMinutes. No text form yet: string(t) is refused.'
  }
), Jf = fe(
  "duration",
  "A length of time (e.g., 2 hours, 30 minutes)",
  {
    technicalDetails: 'A span of hours, minutes and seconds, e.g. 1h30m, 45s. No literal: write duration("1h30m"); the ISO form PT90M fails at the run. The engine gives it back in seconds (5400s). Add it to a timestamp: t + duration("1h30m"); a date takes no duration.'
  }
), Gf = fe(
  "range",
  "A range between two values (e.g., 1 to 100)",
  {
    technicalDetails: "Interval of values with start, end, and inclusivity flags. Syntax: [1..10] (inclusive), (1..10) (exclusive), [1..10) (start inclusive), (1..10] (end inclusive). Comparison operators: < 10, <= 10, > 0, >= 0. Works with: number, text, date, time, date-time, duration."
  }
), xu = Object.freeze([
  jf,
  Zf,
  Ff,
  Bf,
  Vf,
  Uf,
  Jf,
  Gf
]), Ex = Object.freeze(
  new Map(
    xu.map((e) => [
      e.name,
      Object.freeze(e)
    ])
  )
), Kf = "veritas-lang-types", Ix = Object.freeze({
  id: Kf,
  label: "Built-in Types",
  description: "System-provided SimpleType definitions",
  modelType: "data",
  types: xu
});

// ../core-model/src/models/upgradeLegacyChoices.ts
var Dx = new Set(Wr);

// ../core-model/src/models/resolveValueFormat.ts
var nT = co("percent")?.metadata?.format;

// ../core-model/src/models/TypeResolver.ts
var Wf = "Any value \u2014 its type is known only when the blueprint runs", xT = Object.freeze({
  kind: "AnyType",
  name: "any",
  description: Wf,
  cardinality: "SINGLE"
});

// ../core-model/src/models/change/ChangeInfo.schema.ts
var Yf = h({
  /** User ID */
  id: p().min(1),
  /** Display name of the user */
  displayName: p().min(1),
  /** Optional email address */
  email: p().email().optional(),
  /**
   * Optional avatar URL for display surfaces that show a real profile picture
   * (collaborator presence, author chips) — ENG-2306. Canonically
   * `public.accounts.picture_url`, with the OAuth `user_metadata.avatar_url` as
   * a fallback. Purely presentational: {@link createChangeInfo} and
   * `toCommandUser` deliberately don't copy it into persisted change rows,
   * which must not snapshot a URL that can rotate.
   */
  pictureUrl: p().min(1).optional()
}), qf = h({
  /**
   * AI prompt message - a string, or a ref to the message/conversation that
   * generated the change. Optional: an apply row's transcript pointer
   * (ENG-1700) carries no user prompt, only {@link PromptInfoSchema.transcriptStreamId}.
   */
  message: q([
    p(),
    h({
      messageId: p().optional(),
      conversationId: p().optional()
    })
  ]).optional(),
  /**
   * Pointer to a merged user-draft's published transcript (ENG-1700). Stamped
   * onto the `operation='apply'` Timeline change row at merge: the user-draft
   * stream id whose durable archive transcript the apply publishes. Point, not
   * copy — the transcript stays in the author-private archive keyed to the
   * draft; this is just the anchor the "View conversation" affordance reads.
   */
  transcriptStreamId: p().optional(),
  /**
   * Lower bound of the transcript window this change names (ENG-1770), exclusive:
   * the `agent_message_archive.append_seq` high-water mark of the PREVIOUS change.
   * The windowed read returns only turns with `append_seq > fromArchiveCursor`, so
   * "the conversation since the previous change" is representable without replaying
   * the whole stream. Absent ⇒ unbounded below (window opens at the first turn).
   * This phase only defines + reads it; Phase 2 stamps it at commit sites. Paired
   * with {@link PromptInfoSchema.toArchiveCursor}.
   */
  fromArchiveCursor: v().int().nonnegative().optional(),
  /**
   * Upper bound of the transcript window this change names (ENG-1770), inclusive:
   * this change's OWN `agent_message_archive.append_seq` high-water mark, recorded
   * at stamp time. The windowed read returns only turns with
   * `append_seq <= toArchiveCursor`. Absent ⇒ unbounded above (window runs to the
   * draft head) — so an apply with neither bound is a whole-draft window that
   * reproduces the ENG-1700 full-draft transcript exactly.
   */
  toArchiveCursor: v().int().nonnegative().optional()
}), wT = h({
  /** User who performed the operation */
  user: Yf,
  /** Type of operation */
  operation: N(["create", "update", "delete"]),
  /** Entity that was modified */
  entity: gu,
  /** Human-readable description of the operation */
  description: p().min(1),
  /** AI prompt that generated this change (if applicable) */
  prompt: qf.optional(),
  /** Source system that generated the operation */
  source: N(["user", "api", "import", "sync", "ai", "copilot"]),
  /** Additional metadata for specific operation types */
  metadata: A(p(), Ut()).optional()
});

// ../core-model/src/models/change/BaseMarkerInfo.schema.ts
var Tu = h({
  /** Type of marker */
  type: N(["draft", "sync"]),
  /** Unique identifier for the marker */
  markerId: p().min(1),
  /** Model ID this marker belongs to */
  modelId: p().min(1),
  /** Timestamp when the marker was created */
  timestamp: v(),
  /** Additional metadata, stored as JSON (ENG-2997) */
  meta: A(p(), Q)
}), Hf = Tu.extend({
  type: z("draft")
}), Xf = Tu.extend({
  type: z("sync")
}), ST = ie("type", [
  Hf,
  Xf
]);

// ../leap-lang-runtime/src/base/RuntimeLogger.ts
function rn(e) {
  let t = /* @__PURE__ */ new Map();
  return uo(e, null, 0, t), t;
}
function uo(e, t, n, r) {
  r.set(e.id, { node: e, parentId: t, depth: n });
  let o = e;
  for (let i of o.children ?? [])
    uo(i, e.id, n + 1, r);
  for (let i of o.catches ?? []) {
    r.set(i.id, { node: i, parentId: e.id, depth: n + 1 });
    let s = i.children ?? [];
    for (let a of s) uo(a, i.id, n + 1, r);
  }
}

// ../leap-lang-runtime/src/runtime/engine/decision-table-row-ids.ts
function _u(e, t) {
  let n = e?.trace ?? [];
  if (!n.some((i) => i.decisionTable !== void 0))
    return e;
  let r = /* @__PURE__ */ new Map(), o = (i) => {
    let s = r.get(i);
    if (s !== void 0) return s;
    let a = t.find((l) => l.id === i), c = a?.logicFlow === void 0 ? /* @__PURE__ */ new Map() : rn(rt(a.logicFlow, a.id));
    return r.set(i, c), c;
  };
  return {
    ...e,
    trace: n.map((i) => {
      if (i.decisionTable === void 0) return i;
      let s = o(i.modelId).get(i.nodeId)?.node;
      return s === void 0 || !Kc(s) ? i : {
        ...i,
        decisionTable: su(i.decisionTable, s.rows ?? [])
      };
    })
  };
}

// ../leap-lang-runtime/src/runtime/engine/wire-values.ts
var De = class extends Error {
  /** Where in the value, as a path — `lines[0].total`, or `''` at the root. */
  path;
  constructor(t, n) {
    super(t === "" ? n : `${t}: ${n}`), this.name = "UnrepresentableValueError", this.path = t;
  }
}, Qf = 864e5, wu = "list of ", lo = "map of ";
function on(e, t, n, r = "", o = {}) {
  if (e == null) return { type: "absent" };
  let i = Su(t, n);
  switch (typeof e) {
    case "boolean":
      return { type: "boolean", value: e };
    case "number": {
      if (!Number.isFinite(e))
        throw new De(
          r,
          `${String(e)} is not a Veritas number \u2014 \xA79.2 closes the value set and names infinity and NaN as things no implementation may make observable. A JavaScript caller can make one (1/0 is Infinity in JavaScript); a Veritas division by zero faults DivisionByZero instead`
        );
      return po(lm(String(Object.is(e, -0) ? 0 : e)));
    }
    case "bigint":
      return po(e.toString());
    case "string":
      return i === "number" ? po(e) : zu(i) ? vu(e) : { type: "text", value: e };
    case "object":
      break;
    default:
      throw new De(
        r,
        `a ${typeof e} is not a Veritas value (\xA79.2)`
      );
  }
  if (Array.isArray(e)) {
    let u = i?.startsWith(wu) ? i.slice(wu.length) : null;
    return {
      type: "list",
      value: e.map(
        (d, m) => on(d, u, n, `${r}[${m}]`, o)
      )
    };
  }
  if (e instanceof Date) {
    if (Number.isNaN(e.getTime()))
      throw new De(
        r,
        "an invalid Date denotes no day and no instant"
      );
    return zu(i) ? vu(e.toISOString()) : {
      type: "text",
      value: e.getTime() % Qf === 0 ? e.toISOString().slice(0, 10) : e.toISOString()
    };
  }
  let s = Object.getPrototypeOf(e);
  if (s !== Object.prototype && s !== null)
    throw new De(
      r,
      `a ${e.constructor?.name ?? "non-plain object"} is not a Veritas record (\xA79.5.2); only a plain object is`
    );
  let a = i?.startsWith(lo) ? void 0 : n.dataTypes.find((u) => u.name === i), c = (u) => i?.startsWith(lo) ? i.slice(lo.length) : a?.fields.find((d) => d.name === u)?.type ?? null, l = o.undeclaredFields === "drop" && a ? Object.entries(e).filter(
    ([u]) => a.fields.some((d) => d.name === u)
  ) : Object.entries(e);
  return {
    type: "record",
    value: Object.fromEntries(
      l.map(([u, d]) => [
        u,
        on(
          d,
          c(u),
          n,
          r === "" ? u : `${r}.${u}`,
          o
        )
      ])
    )
  };
}
function Su(e, t) {
  let n = t.valueTypes.find(
    (r) => r.name === e
  );
  return n ? Su(n.type, t) : e;
}
function zu(e) {
  return e === "datetime" || e === "date-time";
}
function vu(e) {
  return om(e) ? { type: "datetime", value: e } : { type: "text", value: e };
}
var em = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,9})?(?:Z|([+-])(\d{2}):(\d{2}))$/, tm = 1439, nm = fo(1, 1, 1, 0, 0, 0), rm = fo(9999, 12, 31, 23, 59, 59);
function om(e) {
  let t = em.exec(e);
  if (!t) return !1;
  let [, n, r, o, i, s, a, c, l = "0", u = "0"] = t, [d, m, g, y, x, T] = [n, r, o, i, s, a].map(
    Number
  ), I = Number(l) * 60 + Number(u);
  if (d < 1 || m < 1 || m > 12 || g < 1 || y > 23 || x > 59 || T > 59 || Number(u) > 59 || I > tm) return !1;
  let J = fo(d, m, g, y, x, T);
  if (new Date(J).getUTCDate() !== g) return !1;
  let me = J - (c === "-" ? -1 : 1) * I * 6e4;
  return me >= nm && me <= rm;
}
function fo(e, t, n, r, o, i) {
  let s = /* @__PURE__ */ new Date(0);
  return s.setUTCFullYear(e, t - 1, n), s.setUTCHours(r, o, i, 0), s.getTime();
}
function po(e) {
  return Eu(e) ? { type: "number", value: e } : { type: "text", value: e };
}
var im = /^-?(\d+)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/, sm = 34, am = 6144n, cm = -6176n;
function Eu(e) {
  let t = im.exec(e);
  if (!t) return !1;
  let [, n = "", r = "", o = "0"] = t, i = (n + r).replace(/^0+/, "");
  if (i.length > sm) return !1;
  let s = BigInt(o) - BigInt(r.length), a = s + BigInt(Math.max(i.length, 1)) - 1n;
  return s >= cm && a <= am;
}
var um = /^(-?)(\d+)(?:\.(\d+))?[eE]([+-]?\d+)$/;
function lm(e) {
  let t = um.exec(e);
  if (!t) return e;
  let [, n, r = "", o = "", i = "0"] = t, s = r + o, a = r.length + Number(i);
  return a <= 0 ? `${n}0.${"0".repeat(-a)}${s}` : a >= s.length ? `${n}${s}${"0".repeat(a - s.length)}` : `${n}${s.slice(0, a)}.${s.slice(a)}`;
}

// ../leap-lang-runtime/src/runtime/engine/go-engine-contracts.ts
function mo(e) {
  let t = Iu(e.typeModel?.types ?? []), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), c = (u) => {
    let d = sn(u.type);
    return {
      name: u.name,
      type: d,
      nullable: u.type?.nullable === !0 || d === "any"
    };
  }, l = (u) => u.type === void 0 ? { name: u.name, type: "any", nullable: !0 } : c(u);
  for (let u of e.models) {
    n.set(u.name, u.id), r.set(u.id, u.name);
    let { input: d, output: m, declarations: g } = u.logicFlow.variables;
    o.set(u.name, { inputs: d.map(c), types: t }), i.set(u.name, new Set(d.map((y) => y.name))), s.set(u.name, m.map((y) => y.name)), a.set(u.name, {
      inputs: [...d, ...m, ...g].map(l),
      types: t
    });
  }
  return { functions: n, names: r, contracts: o, inputNames: i, outputNames: s, seedContracts: a };
}
function sn(e) {
  if (e === void 0) return null;
  if (typeof e == "string") return e;
  let t = sn(e.typeRef);
  return t === null ? null : e.cardinality === "LIST" ? `list of ${t}` : e.cardinality === "MAP" ? `map of ${t}` : t;
}
function Iu(e) {
  let t = [], n = [];
  for (let r of e)
    if (r.kind === "Structure")
      t.push({
        name: r.name,
        fields: r.fields.map((o) => ({
          name: o.name,
          type: sn(o.type),
          optional: o.isOptional,
          // A released project is read as JSON: like `wordsOf`, take a
          // field with no type as one that says nothing.
          nullable: o.type?.nullable === !0
        }))
      });
    else {
      let o = sn(r);
      o !== null && n.push({ name: r.name, type: o });
    }
  return { dataTypes: t, valueTypes: n };
}

// ../leap-lang-runtime/src/runtime/engine/go-engine-result.ts
var pm = (e) => e;
function dm() {
  let e = globalThis.crypto;
  if (typeof e.randomUUID == "function") return e.randomUUID();
  let t = e.getRandomValues(new Uint8Array(16));
  t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
  let n = Array.from(t, (r) => r.toString(16).padStart(2, "0"));
  return [
    n.slice(0, 4),
    n.slice(4, 6),
    n.slice(6, 8),
    n.slice(8, 10),
    n.slice(10, 16)
  ].map((r) => r.join("")).join("-");
}
function Au(e, t = {}) {
  let n = t.appId ?? "", r = [...t.models?.values() ?? []], o = e.trace?.trace ?? [], i = mm(o, r, t), s = e.raisedErrors.map(
    (l) => gm(
      l,
      n,
      i(l.nodeId, l.function)
    )
  ), a = e.fault === null ? [] : [bm(e.fault, n, i)], c = e.usage;
  return {
    runId: t.runId ?? dm(),
    outputData: fm(Le(e.outputs), t.outputOrder),
    traceData: _u(xm(e.trace), r),
    errorOutput: s,
    runtimeErrors: a,
    usage: c
  };
}
function fm(e, t) {
  if (t === void 0) return e;
  let n = new Set(t.filter((o) => Object.hasOwn(e, o)));
  for (let o of Object.keys(e)) n.add(o);
  let r = {};
  for (let o of n) Ou(r, o, e[o]);
  return r;
}
function Ou(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    writable: !0,
    configurable: !0
  });
}
function mm(e, t, n) {
  let r, o = (i) => {
    if (r === void 0) {
      r = /* @__PURE__ */ new Map();
      for (let s of t) {
        if (s.logicFlow === void 0) continue;
        let a = rn(
          rt(s.logicFlow, s.id)
        );
        for (let c of a.keys())
          r.has(c) || r.set(c, s.id);
      }
    }
    return r.get(i);
  };
  return (i, s) => {
    let a = s === void 0 ? void 0 : n.functions?.get(s);
    if (a !== void 0) return a;
    let c = n.modelId ?? e[0]?.modelId ?? "";
    return i === void 0 ? c : e.findLast((u) => u.nodeId === i)?.modelId ?? o(i) ?? c;
  };
}
function gm(e, t, n) {
  let r = Le(e.fields), { message: o } = r, i = hm(e.fields.code);
  return {
    nodeRef: { appId: t, modelId: n, nodeId: e.nodeId },
    detail: o == null ? e.type : String(o),
    title: e.type === ym && i !== void 0 ? i : e.type,
    type: e.type,
    fields: r,
    additionalData: {
      function: e.function,
      ...i === void 0 ? {} : { code: i }
    }
  };
}
var ym = "Error";
function hm(e) {
  return bo(e) && e.type === "string" && typeof e.value == "string" ? e.value : void 0;
}
function bm(e, t, n) {
  let r = n(e.nodeId, e.function);
  return {
    nodeRef: { appId: t, modelId: r, nodeId: e.nodeId ?? r },
    detail: e.message,
    title: e.kind,
    additionalData: {
      ...e.function === void 0 ? {} : { function: e.function },
      reference: e.reference
    }
  };
}
function xm(e) {
  return {
    trace: (e?.trace ?? []).map(Tm),
    totalDuration: e?.totalDuration ?? 0
  };
}
function Tm(e) {
  let t = {
    id: e.id,
    modelId: e.modelId,
    callDepth: e.callDepth,
    nodeId: e.nodeId,
    event: pm(e.event),
    timestamp: e.timestamp
  };
  if (e.iteration !== void 0 && (t.iteration = e.iteration), e.dataContext !== void 0 && (t.dataContext = _m(e.dataContext)), e.decisionTable !== void 0 && (t.decisionTable = {
    policy: e.decisionTable.policy,
    firedRows: e.decisionTable.firedRows.map((n) => ({
      rowIndex: n.rowIndex,
      matchedInputCols: n.matchedInputCols,
      firedOutputCols: n.firedOutputCols
    }))
  }), e.exception !== void 0) {
    let { fields: n } = e.exception;
    t.exception = {
      type: e.exception.type,
      detail: e.exception.detail,
      ...bo(n) ? { fields: n } : {}
    };
  }
  return e.unwoundFrom !== void 0 && (t.unwoundFrom = { ...e.unwoundFrom }), e.error !== void 0 && (t.error = e.error), e.conditions !== void 0 && (t.conditions = e.conditions.map((n) => ({ ...n }))), e.call !== void 0 && (t.call = {
    arguments: ze(e.call.arguments),
    ...e.call.result === void 0 ? {} : { result: ze(e.call.result) }
  }), t;
}
function _m(e) {
  return {
    type: e.type,
    variables: Le(e.variables),
    ...e.patch === void 0 ? {} : {
      patch: e.patch.map((t) => ({
        // `engine/trace.go` writes `add` and `replace`.
        op: t.op,
        path: t.path,
        value: ze(t.value)
      }))
    }
  };
}
function bo(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Ru(e, t, n = {}) {
  let r = wm(t.types), o = {};
  for (let [i, s] of Object.entries(e)) {
    if (s === void 0) continue;
    let a = t.inputs.find((u) => u.name === i), c = a?.type, l = {
      type: c == null ? null : go(c),
      nullable: a?.nullable === !0
    };
    Ou(o, i, yo(s, l, r, i, !1, n));
  }
  return JSON.stringify(o);
}
var go = (e) => e.replace(/(^| )timestamp$/, "$1datetime");
function wm(e) {
  return {
    ...e,
    dataTypes: e.dataTypes.map((t) => ({
      ...t,
      fields: t.fields.map((n) => ({
        ...n,
        type: n.type === null ? null : go(n.type)
      }))
    })),
    valueTypes: e.valueTypes.map((t) => ({
      ...t,
      type: go(t.type)
    }))
  };
}
var cn = "any", ku = "list of ", Cu = "map of ";
function yo(e, t, n, r, o, i) {
  if (e === null)
    return t.nullable || o || an(t.type, n) === cn ? { type: "null" } : { type: "absent" };
  if (Array.isArray(e)) {
    let s = zm(an(t.type, n));
    return {
      type: "list",
      value: e.map(
        (a, c) => yo(a, s, n, `${r}[${c}]`, !0, i)
      )
    };
  }
  if (Sm(e)) {
    let s = an(t.type, n), a = vm(s, n), c = i.undeclaredFields === "drop" ? Pu(s, n) : void 0, l = c ? Object.entries(e).filter(
      ([u]) => c.fields.some((d) => d.name === u)
    ) : Object.entries(e);
    return {
      type: "record",
      value: Object.fromEntries(
        l.map(([u, d]) => [
          u,
          yo(
            d,
            a(u),
            n,
            r === "" ? u : `${r}.${u}`,
            !1,
            i
          )
        ])
      )
    };
  }
  return ho(on(e, t.type, n, r, i), o);
}
var $u = { type: cn, nullable: !1 }, Nu = { type: null, nullable: !1 };
function zm(e) {
  return e === cn ? $u : e?.startsWith(ku) ? { type: e.slice(ku.length), nullable: !1 } : Nu;
}
function vm(e, t) {
  if (e === cn) return () => $u;
  if (e?.startsWith(Cu)) {
    let r = { type: e.slice(Cu.length), nullable: !1 };
    return () => r;
  }
  let n = Pu(e, t)?.fields ?? [];
  return (r) => {
    let o = n.find((i) => i.name === r);
    return o ? { type: o.type, nullable: o.nullable === !0 } : Nu;
  };
}
function Pu(e, t) {
  return t.dataTypes.find((n) => n.name === e);
}
function an(e, t) {
  let n = t.valueTypes.find((r) => r.name === e);
  return n ? an(n.type, t) : e;
}
function Sm(e) {
  if (!bo(e)) return !1;
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function ho(e, t) {
  switch (e.type) {
    case "absent":
      return t ? { type: "null" } : { type: "absent" };
    case "boolean":
      return { type: "bool", value: e.value };
    case "text":
      return { type: "string", value: e.value };
    case "datetime":
      return { type: "timestamp", value: e.value };
    case "number":
    case "date":
    case "duration":
      return { type: e.type, value: e.value };
    case "list":
      return {
        type: "list",
        value: e.value.map((n) => ho(n, !0))
      };
    case "record":
      return {
        type: "record",
        value: Object.fromEntries(
          Object.entries(e.value).map(([n, r]) => [
            n,
            ho(r, !1)
          ])
        )
      };
  }
}

// ../veritas-engine-go/src/module.ts
var un = Symbol.for("@leapter/veritas-engine-go"), ut = () => globalThis;
function ln() {
  return ut()[un];
}
function Lu(e) {
  let t = ut(), n = ln();
  if (n !== void 0) return n;
  let r, o = () => {
    t[un] === r && delete t[un];
  };
  return r = e(o), t[un] = r, r.catch(o), r;
}
async function Du(e, t, n, r) {
  let [o, i] = await Promise.all([Em(n, r), e]), s = new o(), a = await Cm(i, s.importObject), c = ut();
  delete c.__veritasEngine;
  let l = s.run(a), u = c.__veritasEngine;
  if (u === void 0) {
    let m = await l.then(
      () => {
      },
      (g) => g
    );
    throw new Error("The engine module ended before it set __veritasEngine.", {
      cause: m
    });
  }
  let d = () => {
    c.__veritasEngine === u && delete c.__veritasEngine, t();
  };
  return l.then(d, d), u;
}
async function Em(e, t) {
  let n = ut(), r = "the host's own glue";
  if (n.Go === void 0) {
    let o = e();
    if (delete n.fs, typeof o == "function")
      r = "the bundled wasm_exec.js", await o();
    else {
      r = String(o);
      try {
        await import(
          /* webpackIgnore: true */
          /* @vite-ignore */
          r
        );
      } catch (i) {
        throw new Error(
          `Go's glue could not be loaded from ${r}. Give the URL of wasm_exec.js with the option glue, or start the engine with '@leapter/veritas-engine-go/embedded', which bundles the glue.`,
          { cause: i }
        );
      }
    }
    t !== void 0 && Im(t);
  }
  if (typeof n.Go != "function")
    throw new Error(`Go's glue (${r}) did not set globalThis.Go.`);
  return n.Go;
}
function Im(e) {
  let t = ut().fs;
  t === void 0 || typeof t.writeSync != "function" || (t.writeSync = (n, r) => (e(Uint8Array.from(r)), r.length));
}
function km(e) {
  return typeof e == "object" && e !== null && typeof e.arrayBuffer == "function" && typeof e.headers == "object";
}
async function Cm(e, t) {
  if (!km(e))
    return (await WebAssembly.instantiate(e, t)).instance;
  if (!e.ok)
    throw new Error(
      `The engine module could not be fetched: ${e.status} ${e.statusText} (${e.url}).`
    );
  return e.headers.get("content-type")?.trim().toLowerCase() === "application/wasm" && typeof Response < "u" && e instanceof Response && typeof WebAssembly.instantiateStreaming == "function" ? (await WebAssembly.instantiateStreaming(e, t)).instance : (await WebAssembly.instantiate(await e.arrayBuffer(), t)).instance;
}

// ../veritas-engine-go/src/reply.ts
var pn = class extends Error {
  diagnostics;
  constructor(t) {
    let [n] = t, r = t.length > 1 ? ` (and ${t.length - 1} more)` : "";
    super(
      n === void 0 ? "The engine refused the request." : `The engine refused the request: ${n.kind}: ${n.message}${r}`
    ), this.name = "EngineRefusedError", this.diagnostics = t;
  }
}, dn = class extends Error {
  kind;
  constructor(t, n) {
    super(n), this.name = "EngineRequestError", this.kind = t;
  }
}, Mu = (e) => typeof e == "object" && e !== null && !Array.isArray(e);
function fn(e) {
  if (typeof e != "string")
    throw new Error(
      "The engine module ended during the call and gave no reply. Load the engine again."
    );
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    throw new Error(
      `The engine module answered text that is not JSON: ${e.slice(0, 200)}`
    );
  }
  if (Mu(t)) {
    if (Array.isArray(t.refusal))
      throw new pn(t.refusal);
    if (Mu(t.requestError)) {
      let { kind: n, message: r } = t.requestError;
      throw new dn(String(n), String(r ?? ""));
    }
  }
  return t;
}

// ../veritas-engine-go/src/engine.ts
var Am = [
  "steps",
  "loopPasses",
  "calculationSteps",
  "dataWritten",
  "callLevels"
], Zu = "tagged", mn = 2, ju = (e) => JSON.stringify(
  e,
  (t, n) => typeof n == "number" && !Number.isFinite(n) ? String(n) : n
);
function Om(e) {
  let t = e?.budget;
  if (t === void 0) return "";
  let n = {};
  for (let r of Am)
    t[r] !== void 0 && (n[r] = t[r]);
  return ju({ budget: n });
}
function Rm(e) {
  let t = {
    form: e?.form ?? Zu,
    trace: e?.trace ?? mn
  };
  return e?.from !== void 0 && (t.from = e.from), ju(t);
}
var $m = () => performance.now();
function Nm(e, t) {
  return {
    execute: (n, r, o) => fn(
      e.execute(t, n, r, Rm(o))
    ),
    release: () => e.release(t)
  };
}
function Pm(e) {
  return {
    link(t, n) {
      let { handle: r } = fn(
        e.link(t, Om(n), $m)
      );
      return Nm(e, r);
    },
    version: () => fn(e.version())
  };
}
function Fu(e, t, n) {
  return Promise.resolve(e).then(void 0, () => {
  }), Lu(
    (r) => Du(e, r, t, n).then(Pm)
  );
}

// ../veritas-engine-go/src/result.ts
var Bu = N(["completed", "raised", "fault"]), Vu = h({
  steps: v(),
  loopPasses: v(),
  calculationSteps: v(),
  dataWritten: v(),
  callLevels: v()
}), Uu = h({
  kind: p(),
  message: p(),
  nodeId: p().optional(),
  function: p().optional(),
  reference: h({ kind: p() })
}), Lm = h({
  nodeId: p(),
  function: p(),
  type: p(),
  fields: A(p(), Z())
}), Dm = h({
  op: p(),
  path: p(),
  value: Z()
}), Mm = h({
  type: N(["full", "patch"]),
  variables: A(p(), Z()),
  patch: b(Dm).optional()
}), Zm = h({
  callDepth: v(),
  modelId: p(),
  nodeId: p()
}), jm = h({
  id: p(),
  modelId: p(),
  callDepth: v(),
  nodeId: p(),
  event: p(),
  timestamp: v(),
  dataContext: Mm.optional(),
  iteration: v().optional(),
  conditions: b(h({ nodeId: p(), result: E() })).optional(),
  decisionTable: h({
    policy: p(),
    firedRows: b(
      h({
        rowIndex: v(),
        matchedInputCols: b(v()),
        firedOutputCols: b(v())
      })
    )
  }).optional(),
  call: h({ arguments: Z(), result: Z().optional() }).optional(),
  exception: h({ type: p(), detail: p(), fields: Z() }).optional(),
  unwoundFrom: Zm.optional(),
  error: Uu.optional()
}), Fm = h({
  trace: b(jm),
  totalDuration: v(),
  outcome: Bu,
  usage: Vu,
  truncated: h({ entries: v() }).optional()
}), bw = h({
  outcome: Bu,
  outputs: A(p(), Z()),
  raisedErrors: b(Lm),
  fault: Uu.nullable(),
  usage: Vu,
  // `omitempty` in `result.go`; the pinned module sends it at every level.
  trace: Fm.optional()
}), Ju = h({
  kind: p(),
  id: p().optional(),
  name: p().optional(),
  get owner() {
    return Ju.optional();
  }
}), xw = h({
  kind: p(),
  message: p(),
  location: h({
    modelId: p().optional(),
    modelPath: p().optional(),
    element: Ju.optional(),
    field: p(),
    offset: v().optional(),
    length: v().optional()
  })
}), Tw = h({
  engineVersion: p(),
  languageVersion: p(),
  exportVersion: p()
});

// ../veritas-engine-go/src/served.ts
function Gu(e, t) {
  return Fu(e, () => {
    let n = t?.glue;
    if (n === void 0 || n === "")
      throw new Error(
        "Go's glue has no URL: '@leapter/veritas-engine-go/served' loads only the glue that the host gives. Give the URL of wasm_exec.js with the option glue."
      );
    return n;
  }, t?.output);
}

// src/describe.ts
var Bm = {
  string: { type: "string" },
  number: { type: "number" },
  bool: { type: "boolean" },
  date: { type: "string", format: "date" },
  timestamp: { type: "string", format: "date-time" },
  duration: { type: "string", format: "duration" }
};
function Ku(e, t) {
  let n = new Map(
    (e.typeModel?.types ?? []).map((a) => [
      a.name,
      a
    ])
  ), r = t.logicFlow.variables, o = (a) => ({
    types: n,
    inputs: a,
    expanding: /* @__PURE__ */ new Set()
  }), { required: i, ...s } = xo(
    r?.output ?? [],
    o(!1)
  );
  return {
    input: xo(r?.input ?? [], o(!0)),
    output: s
  };
}
function xo(e, t) {
  let n = {}, r = [];
  for (let o of e) {
    let i = { ...To(o.type, t) };
    o.label && (i.title = o.label), o.description && (i.description = o.description);
    let s = o.defaultValue !== void 0;
    s && (i.default = o.defaultValue), Object.defineProperty(n, o.name, {
      value: i,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), o.isOptional !== !0 && !(t.inputs && s) && r.push(o.name);
  }
  return {
    type: "object",
    properties: n,
    ...r.length > 0 ? { required: r } : {},
    additionalProperties: !1
  };
}
function To(e, t) {
  if (e === void 0) return {};
  let n = Vm(e, t);
  if (e.options !== void 0 && e.options.length > 0) {
    let r = n.type === "number";
    n = {
      ...n,
      enum: e.options.map((o) => r ? Number(o) : o)
    };
  }
  return e.cardinality === "LIST" ? n = { type: "array", items: n } : e.cardinality === "MAP" && (n = { type: "object", additionalProperties: n }), e.nullable === !0 ? { ...n, nullable: !0 } : n;
}
function Vm(e, t) {
  let n = e.typeRef;
  if (n === void 0) return {};
  if (typeof n != "string") return To(n, t);
  let r = Bm[n];
  if (r !== void 0) return { ...r };
  let o = t.types.get(n);
  if (o === void 0 || t.expanding.has(n)) return {};
  let i = { ...t, expanding: new Set(t.expanding).add(n) };
  return o.kind === "Structure" ? xo(o.fields ?? [], i) : To(o, i);
}

// src/core.ts
var Um = { budget: { steps: 1e4 } }, _o = {};
function Yu(e) {
  _o = e;
}
var Jm = 8, ve = /* @__PURE__ */ new Map();
async function Gm(e, t, n, r = {}) {
  let o = r.engine ?? "go";
  if (o !== "go")
    throw new Error(
      `The engine "${o}" is not in @leapter/runtime-browser. A run is on the Go engine of Veritas 1.0: leave the option engine out.`
    );
  let i = qu(e, t), { linked: s, contracts: a } = qm(await Wm(r), e), c = a.contracts.get(i.name), l = a.inputNames.get(i.name), u = Ru(
    Object.fromEntries(
      Object.entries(n).filter(([m]) => l.has(m))
    ),
    c
  ), d = s.execute(i.name, u, {
    form: "tagged",
    trace: mn
  });
  return {
    ...Au(d, {
      modelId: i.id,
      functions: a.functions,
      outputOrder: a.outputNames.get(i.name)
    }),
    engine: "go"
  };
}
function Km(e, t) {
  return Ku(e, qu(e, t));
}
function qu(e, t) {
  if (e?.version !== "3" || !Array.isArray(e.models))
    throw new Error(
      "@leapter/runtime-browser takes the compiled project of version 3, the file that `leapter package --payload` writes. This object is not one: Lab models (the output of `leapter convert`) no longer run here."
    );
  let n = e.models.filter(
    (i) => i.visibility === "public"
  ), r = n.find((i) => i.name === t);
  if (r) return r;
  let o = n.map((i) => i.name).sort().join(", ") || "(none)";
  throw new Error(
    `The project has no public function "${t}". Its public functions: ${o}.`
  );
}
function Wm(e) {
  let t = ln();
  if (t !== void 0) return t;
  let n = e.wasm ?? _o.wasm, r = Wu(e.glue ?? _o.glue), o = typeof n == "string" || n instanceof URL ? fetch(Wu(n)) : n;
  return Gu(o, { glue: r });
}
function Wu(e) {
  let t = globalThis.document?.baseURI ?? globalThis.location?.href;
  return typeof e == "string" && t !== void 0 ? new URL(e, t) : e;
}
function Ym(e) {
  if (!Object.hasOwn(e, "source")) return JSON.stringify(e);
  let t = { ...e };
  return delete t.source, JSON.stringify(t);
}
function qm(e, t) {
  let n = ve.get(t);
  if (ve.delete(t), n !== void 0 && n.engine === e)
    return ve.set(t, n), n;
  let r = mo(t), o = {
    engine: e,
    linked: e.link(Ym(t), Um),
    contracts: r
  };
  ve.set(t, o);
  for (let [i, s] of ve) {
    if (ve.size <= Jm) break;
    ve.delete(i);
    try {
      s.linked.release();
    } catch {
    }
  }
  return o;
}

// src/browser.ts
Yu({
  wasm: new URL("./veritas_engine.wasm", import.meta.url),
  glue: new URL("./wasm_exec.js", import.meta.url)
});
export {
  Km as describeBlueprint,
  Gm as runBlueprint
};
/*! Bundled license information:

fast-json-patch/module/helpers.mjs:
  (*!
   * https://github.com/Starcounter-Jack/JSON-Patch
   * (c) 2017-2022 Joachim Wester
   * MIT licensed
   *)

fast-json-patch/module/duplex.mjs:
  (*!
   * https://github.com/Starcounter-Jack/JSON-Patch
   * (c) 2017-2021 Joachim Wester
   * MIT license
   *)
*/
