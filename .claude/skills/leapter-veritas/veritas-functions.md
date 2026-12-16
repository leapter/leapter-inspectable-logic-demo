# Veritas Library Functions

Language version 0.13, toolchain release 0.13.1.

This file is written from the tested list of what the product offers. Use no type word and no function that is not here. For the statements, see `veritas-spec.md`.

## Type words

A declaration writes one of these type words: `bool`, `string`, `number`, `date`, `timestamp`, `duration`. A collection writes `list of T` or `map of T`, and a value that can be missing writes `T | null`. A value whose shape is not known is `any`, and each use of it needs a test of its kind (see `veritas-spec.md`).

The product refuses these types. Never write them:

- The type `percent` of the Lab standard type library, as the Lab prints a parameter of it.
- The type word `datetime` of the Lab type `date-time`.
- The type word `time` of the Lab.
- The type word `range` of the Lab.
- A local with `?`.
- A choice on a local: `t: string choice ["a", "b"]`.

## Functions

The 62 functions below are all the library functions there are. `has(x)`, the test of an optional value, is in `veritas-spec.md`. Each row is a tested example: the call, the types of its inputs → the type of its result, and a run, its inputs → its result.

### Called by name

A call names the function, then its values in brackets: `size(xs)`, `math.round(x)`.

| Call | Types | Run |
| --- | --- | --- |
| `math.round(x)` | `x: number` → `number` | `{"x":2.6}` → `3` |
| `math.floor(x)` | `x: number` → `number` | `{"x":2.7}` → `2` |
| `math.ceil(x)` | `x: number` → `number` | `{"x":2.1}` → `3` |
| `math.trunc(x)` | `x: number` → `number` | `{"x":-2.7}` → `-2` |
| `math.abs(x)` | `x: number` → `number` | `{"x":-3}` → `3` |
| `math.sign(x)` | `x: number` → `number` | `{"x":-3}` → `-1` |
| `math.sqrt(x)` | `x: number` → `number` | `{"x":9}` → `3` |
| `math.cbrt(x)` | `x: number` → `number` | `{"x":27}` → `3` |
| `math.pow(a, b)` | `a: number`, `b: number` → `number` | `{"a":2,"b":10}` → `1024` |
| `math.exp(x)` | `x: number` → `number` | `{"x":0}` → `1` |
| `math.log(x)` | `x: number` → `number` | `{"x":1}` → `0` |
| `math.log10(x)` | `x: number` → `number` | `{"x":1000}` → `3` |
| `math.log2(x)` | `x: number` → `number` | `{"x":8}` → `3` |
| `math.least(x)` | `x: list of number` → `number` | `{"x":[3,1,2]}` → `1` |
| `math.greatest(x)` | `x: list of number` → `number` | `{"x":[3,1,2]}` → `3` |
| `math.sum(x)` | `x: list of number` → `number` | `{"x":[1,2,3.5]}` → `6.5` |
| `size(x)` | `x: list of number` → `number` | `{"x":[1,2,3]}` → `3` |
| `text.upper(x)` | `x: string` → `string` | `{"x":"abc"}` → `"ABC"` |
| `text.lower(x)` | `x: string` → `string` | `{"x":"ABC"}` → `"abc"` |
| `matches(x, "^a[0-9]+$")` | `x: string` → `bool` | `{"x":"a12"}` → `true` |
| `number(x)` | `x: string` → `number` | `{"x":"12.5"}` → `12.5` |
| `string(x)` | `x: number` → `string` | `{"x":12}` → `"12"` |
| `bool(x)` | `x: string` → `bool` | `{"x":"true"}` → `true` |
| `to_text(x)` | `x: date` → `string` | `{"x":"2026-01-31"}` → `"2026-01-31"` |
| `date(x)` | `x: string` → `date` | `{"x":"2026-01-31"}` → `"2026-01-31"` |
| `string(timestamp(x).getFullYear("UTC"))` | `x: string` → `string` | `{"x":"2026-01-31T10:00:00Z"}` → `"2026"` |
| `duration(x)` | `x: string` → `duration` | `{"x":"1h30m"}` → `"5400s"` |
| `is_before(a, b)` | `a: date`, `b: date` → `bool` | `{"a":"2026-01-30","b":"2026-01-31"}` → `true` |
| `is_after(a, b)` | `a: date`, `b: date` → `bool` | `{"a":"2026-01-30","b":"2026-01-31"}` → `false` |
| `is_same_date(a, b)` | `a: date`, `b: date` → `bool` | `{"a":"2026-01-31","b":"2026-01-31"}` → `true` |
| `days_between(a, b)` | `a: date`, `b: date` → `number` | `{"a":"2026-01-01","b":"2026-01-31"}` → `30` |
| `year_of(x)` | `x: date` → `number` | `{"x":"2026-01-31"}` → `2026` |
| `month_of(x)` | `x: date` → `number` | `{"x":"2026-01-31"}` → `1` |
| `day_of(x)` | `x: date` → `number` | `{"x":"2026-01-31"}` → `31` |
| `weekday_of(x)` | `x: date` → `number` | `{"x":"2026-02-02"}` → `1` |
| `type(x) == number` | `x: number` → `bool` | `{"x":1}` → `true` |

### Called after a value

A call writes the function after its first value and a `.`: `xs.sort()`, `name.trim()`.

| Call | Types | Run |
| --- | --- | --- |
| `x.slice(1, 3)` | `x: list of number` → `list of number` | `{"x":[1,2,3,4]}` → `[2,3]` |
| `x.reverse()` | `x: list of number` → `list of number` | `{"x":[1,2,3]}` → `[3,2,1]` |
| `x.distinct()` | `x: list of number` → `list of number` | `{"x":[1,2,1]}` → `[1,2]` |
| `x.sort()` | `x: list of number` → `list of number` | `{"x":[3,1,2]}` → `[1,2,3]` |
| `x.contains("b")` | `x: string` → `bool` | `{"x":"abc"}` → `true` |
| `x.startsWith("a")` | `x: string` → `bool` | `{"x":"abc"}` → `true` |
| `x.endsWith("c")` | `x: string` → `bool` | `{"x":"abc"}` → `true` |
| `x.substring(1, 3)` | `x: string` → `string` | `{"x":"abcd"}` → `"bc"` |
| `x.indexOf("b")` | `x: string` → `number` | `{"x":"abcb"}` → `1` |
| `x.lastIndexOf("b")` | `x: string` → `number` | `{"x":"abcb"}` → `3` |
| `x.trim()` | `x: string` → `string` | `{"x":"  a b  "}` → `"a b"` |
| `x.split(",")` | `x: string` → `list of string` | `{"x":"a,b,c"}` → `["a","b","c"]` |
| `x.replace("a", "o")` | `x: string` → `string` | `{"x":"banana"}` → `"bonono"` |
| `x.join("-")` | `x: list of string` → `string` | `{"x":["a","b","c"]}` → `"a-b-c"` |
| `x.format([1, "b"])` | `x: string` → `string` | `{"x":"%s and %s"}` → `"1 and b"` |
| `timestamp(x).getFullYear("UTC")` | `x: string` → `number` | `{"x":"2026-01-31T10:20:30.400Z"}` → `2026` |
| `timestamp(x).getDate("UTC")` | `x: string` → `number` | `{"x":"2026-01-31T10:20:30.400Z"}` → `31` |
| `timestamp(x).getHours("UTC")` | `x: string` → `number` | `{"x":"2026-01-31T10:20:30.400Z"}` → `10` |
| `timestamp(x).getMinutes("UTC")` | `x: string` → `number` | `{"x":"2026-01-31T10:20:30.400Z"}` → `20` |
| `timestamp(x).getSeconds("UTC")` | `x: string` → `number` | `{"x":"2026-01-31T10:20:30.400Z"}` → `30` |
| `timestamp(x).getMilliseconds("UTC")` | `x: string` → `number` | `{"x":"2026-01-31T10:20:30.400Z"}` → `400` |

### Macros

A call writes the function after a list and a `.`, with a name and an expression: `xs.map(x, x * 2)`. The name (`x`) is a local of the function, declared with the element type.

| Call | Types | Run |
| --- | --- | --- |
| `xs.map(x, x * 2)` | `xs: list of number` → `list of number`; local `x: number` | `{"xs":[1,2]}` → `[2,4]` |
| `xs.filter(x, x > 1)` | `xs: list of number` → `list of number`; local `x: number` | `{"xs":[1,2,3]}` → `[2,3]` |
| `xs.all(x, x > 0)` | `xs: list of number` → `bool`; local `x: number` | `{"xs":[1,2]}` → `true` |
| `xs.exists(x, x > 1)` | `xs: list of number` → `bool`; local `x: number` | `{"xs":[1,2]}` → `true` |
| `xs.sortBy(x, 0 - x)` | `xs: list of number` → `list of number`; local `x: number` | `{"xs":[1,3,2]}` → `[3,2,1]` |
