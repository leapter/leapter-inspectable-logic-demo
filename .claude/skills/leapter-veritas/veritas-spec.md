# Veritas Language Reference

Language version 0.13.

This file teaches the language, and `veritas-functions.md` the type words and the library functions. A form that neither file shows is not offered: do not write it.

## Design philosophy

A blueprint is **living documentation**: domain experts who are not programmers read it and check it. Write every name, label and description for them:

- Write names in full words: `monthlyPremium`, not `mp`. Inputs, outputs, locals and fields are camelCase; types and error types are PascalCase, and an error type names the situation (`OutOfStock`).
- Use domain words in labels: `//* Apply the no-claims discount`, not `//* Multiply by 0.9`.
- A description explains the business reason: the regulation, the policy, the domain rule.
- Write for a readable run. Name a loop item after what it holds (`line`, not `x`). Before you build a value of more than two or three fields, compute each field into a labelled local.
- **Never re-implement what the language provides.** For dates, declare the input `date` and use `days_between`, `year_of`, `month_of`, `is_before`; for rounding, `math.round`; for text, `contains`, `startsWith`, `split`. The built-ins are exact and give the same answer in every engine.

## Documents

A project holds function documents and at most one types document.

- A **function document** holds exactly one function. A helper is its own blueprint (see _Calls_).
- The **types document** holds the structures, the named choices, the value types and the error types of the project (see _The types document_).

Never write a `define` in a function document, or a function in the types document.

A function document is the file `logic/<slug>/<slug>.logic.vts`, and the types document is `data/types.data.vts`.

### Labels and descriptions

Every step, every branch, every parameter and every local has a `//*` label on the line above it. A label is a short headline of 2 to 6 words, with no period at the end. It says the business meaning, never the expression again.

A description is text between `"""` and `"""`. It goes under the label of a function (1 to 3 sentences on the purpose of the blueprint), and it is required in every section and every catch clause. The language has no other comment: `//` and `/* */` are refused.

Give each node its own label. Name each branch by the case it handles. Never write a bare `Set x`, `Return`, `Throw`, `Condition` or `Else`.

| Code | Good label | Bad label |
| --- | --- | --- |
| `overtimePay = overtimeHours * rate * 1.5;` | `//* Overtime pay (1.5x rate)` | `//* Multiply hours by rate and 1.5` |
| `deliveryFee = 0;` | `//* Free delivery (order of 50 or more)` | `//* Set delivery fee to zero` |
| `if (driverAge < 25)` | `//* Young driver (under 25)` | `//* Condition` |
| `throw "Amount must be positive";` | `//* Refuse a negative amount` | `//* Throw` |

### Identifiers

**Never write an identifier.** The product adds them: a `//#id` line on each function, and a marker such as `@V-0a1b2c3d` on each step. The examples in this file have none. When you change a function that has them, with an edit or a full rewrite, keep the markers on every node you keep, and never invent one. The marker carries the node identity: without it, comments and diffs see a removed node and a new one.

## Functions

A function declares its contract in three blocks, in this order: `inputs { }`, `outputs { }` and `locals { }`. Its steps follow.

```veritas
//* Order Discount
"""Gives a discount of 10 percent on an order of 100 or more."""
public function order_discount {
  inputs {
    //* Order amount
    amount: number
  }
  outputs {
    //* Discount
    discount: number
  }
  //* Large order?
  choose {
    //* 100 or more
    if (amount >= 100) {
      //* Ten percent off
      discount = amount * 10 / 100;
    }
    //* Below 100
    else {
      //* No discount
      discount = 0;
    }
  }
}
```

> Input `{"amount": 150}` → Output `{"discount": 15}`
> Input `{"amount": 40}` → Output `{"discount": 0}`

- **Visibility.** `public` directly before `function` makes a blueprint callable through the API. Without it a blueprint is private: runnable in the app, callable by other blueprints, not an endpoint. A project needs at least one public blueprint.
- **Names.** Every name is unique across the three blocks.
- **No contract as a signature.** `function order_discount(amount: number) -> discount` is refused. Write `inputs { }` and `outputs { }`.
- **No `var`.** A step never declares a name, so `var total = 0;` is refused.

### Outputs

**Write every output on every path, or make the output optional.** The checker follows each path. An output with no `?` that a path can leave unwritten is refused (`MaybeUnwritten`), and so is a read of a local that a path has not written. These paths count:

- A `choose` with no `else`, and a decision table with no last row of `any` cells, even when they name every value of a choice. A branch that ends in `throw` needs no write.
- A loop body, which can run zero times: after the loop, its item is unwritten too.
- A `disabled` step, which writes nothing: a switched-off call gives no result to read.
- A catch clause: its section can stop before any write, so the clause writes the outputs itself and reads nothing that only the section wrote.

Give the name a value on every path, or a default (see _Optional inputs and defaults_). Write an output as `name?: T` when a path has no value for it:

```veritas
//* Find a Voucher
"""Gives the code of the first voucher for a customer, when one exists."""
public function find_voucher {
  inputs {
    //* Customer
    customer: string
    //* Voucher owners
    owners: list of string
    //* Voucher codes
    codes: list of string
  }
  outputs {
    //* Voucher code
    code?: string
  }
  locals {
    //* Owner
    owner: string
    //* Position
    at: number
  }
  //* Each owner
  for (owner, at in owners) {
    //* This customer?
    choose {
      //* Found the customer
      if (owner == customer) {
        //* Take the code
        code = codes[at];
        //* Stop looking
        break;
      }
    }
  }
}
```

> Input `{"customer": "Ada", "owners": ["Bob", "Ada"], "codes": ["B-1", "A-7"]}` → Output `{"code": "A-7"}`
> Input `{"customer": "Eve", "owners": ["Bob"], "codes": ["B-1"]}` → Output `{}`

### Optional inputs and defaults

An input with `?` can be left out by the caller: `name?: string`. A read of a missing input fails the run, so test it with `has(name)` before you read it.

**A default follows the type**: `rate: number = 0.19`, `total: number = 0`, `notes: list of string = []`, `packing: Packing = "box"`. A caller can leave out an input with a default. A local's default holds once, before the first step, not on each pass of a loop. A default outside the choice of its type is refused (`DefaultTypeMismatch`). A structure default is a map with quoted keys: `{"fee": 0, "days": 0}`.

```veritas
//* Greeting
"""Greets a customer by name when the name is known."""
public function greeting {
  inputs {
    //* Customer name
    name?: string
    //* Greeting word
    word: string = "Hello"
  }
  outputs {
    //* Greeting
    text: string
  }
  //* Greet by name when known
  text = has(name) ? word + " " + name : word;
}
```

> Input `{"name": "Ada"}` → Output `{"text": "Hello Ada"}`
> Input `{"word": "Hi"}` → Output `{"text": "Hi"}`

### Locals

**Declare every local with its type**, in `locals { }`, with a label. A local is every name a step writes that is not an output: a working value, a loop item, a loop position, a counter, and the name of a macro (the `item` of `items.map(item, item * 2)`).

- **A value that can be missing is `T | null`.** Write `best: number | null`, never `best?: number`: a local has no `?`. Test it with `== null` before you use it as a `T`. Give it its first `null` with a step (`best = null;`), not with a default.
- **A call result is the one local with no type.** Write its name alone, as _Calls_ shows.

```veritas
//* Longest Name
"""Finds the longest name of a list, or says that the list is empty."""
public function longest_name {
  inputs {
    //* Names
    names: list of string
  }
  outputs {
    //* Longest name
    longest: string
  }
  locals {
    //* Name
    name: string
    //* Best so far
    best: string | null
  }
  //* Nothing found yet
  best = null;
  //* Each name
  for (name in names) {
    //* Longer than the best?
    choose {
      //* First name
      if (best == null) {
        //* Keep it
        best = name;
      }
      //* Longer name
      if (size(name) > size(best)) {
        //* Keep the longer one
        best = name;
      }
    }
  }
  //* Give the best, or say none
  longest = best == null ? "none" : best;
}
```

> Input `{"names": ["Ada", "Grace", "Bob"]}` → Output `{"longest": "Grace"}`
> Input `{"names": []}` → Output `{"longest": "none"}`

## Types

The type words are in `veritas-functions.md`, section _Type words_. Use no other word: a type the product refuses is listed there too.

| Form | Example | Meaning |
| --- | --- | --- |
| A type word | `amount: number` | One value of that type. |
| A list | `amounts: list of number` | Values read by position: `amounts[0]`. |
| A map | `prices: map of number` | Values read by key: `prices["tea"]`. |
| A structure | `order: Order` | A structure of the types document, read by its fields: `order.customer`. |
| A choice | `tier: string choice ["gold", "silver"]`, `stars: number choice [1, 2, 3]`, `tags: list of string choice ["new", "vip"]` | One value of a fixed set; on a list, each item. The run refuses any other value. |
| A named type | `packing: Packing`, `price: EuroAmount` | A named choice or a value type of the types document. |
| A missing value | `voucher: string \| null` | The type, or `null`. |
| Not known | `raw: any` | A value whose shape is not known. |

**No annotation, no bound and no value format.** A type, a field or a value has no `@` annotation, no minimum, no maximum, no length limit and no format. Check a range or a length in the logic, and `throw` when it fails.

### Dates and timestamps

A `date` is a calendar day: `2026-11-30`. A `timestamp` is a moment: its input is an RFC 3339 text with seconds and an offset, `2026-11-30T11:00:00+01:00`. The run gives a timestamp back in UTC: `2026-11-30T10:00:00Z`. A `duration` is a span of time, written `1h30m`, `45m` or `30s`; the run refuses `PT90M`.

- Compare two timestamps with `==` and `<`: they compare the moments, not the texts.
- `end - start` is a duration, and a duration compares with a duration: `end - start >= duration("11h")`.
- A duration moves a timestamp: `start + length`, `start - duration("45m")`.
- Read a part in a zone: `start.getHours("Europe/Berlin")`.

**There is no clock**: no `now()` and no today. Take the date of the run as an input, `asOf: date` or `asOf: timestamp`. **Never write `string(t)` of a timestamp**: a timestamp has no text form yet, so give it out as it is. **Never add a duration to a date**: a duration moves a timestamp only.

```veritas
//* Plan a Shift
function plan_shift {
  inputs {
    //* Start
    start: timestamp
    //* Length of the shift
    length: duration
    //* End of the last shift
    lastEnd: timestamp
  }
  outputs {
    //* End
    end: timestamp
    //* Start of the briefing
    briefing: timestamp
    //* Rested 11 hours
    rested: bool
    //* Hour in Berlin
    berlinHour: number
  }
  //* Times of the shift
  assign {
    end = start + length;
    briefing = start - duration("45m");
    rested = start - lastEnd >= duration("11h");
    berlinHour = start.getHours("Europe/Berlin");
  }
}
```

> Input `{"start": "2026-11-30T11:00:00+01:00", "length": "1h30m", "lastEnd": "2026-11-29T20:00:00Z"}` → Output `{"end": "2026-11-30T11:30:00Z", "briefing": "2026-11-30T09:15:00Z", "rested": true, "berlinHour": 11}`

### Declare a structure for data of a known shape

**When you know the shape of the data, declare a structure for it.** The run checks every input against its declared type before your logic runs: a missing field, or a field of the wrong type, is refused for free. Use `any` only for data whose shape is not known.

### The types document

The types document defines each type once, with a description:

- A structure: `define Name "Description" as Structure { … }`, one field on each line, `name: Type "Description"`. A field can have a type word, a list, a structure, a choice or a named type. A field with `?` can be missing (read it after `has(order.voucher)`), and a field can have a default before its description.
- A named choice: `define Packing "…" as string choice ["box", "bag"]`. When more than one input or field takes the same set of values, define it once and declare each of them with the name, not with `string`. A local takes no inline choice (`local-constraint`): declare it with a named choice.
- A value type: `define EuroAmount "…" as number`, a name for a type word.
- An error type: `define OutOfStock "…" as Error { … }` (see _Error types_).

```veritas
define Order "An order of the shop" as Structure
{
  customer: string "The name of the customer"
  lines: list of OrderLine "The lines of the order"
  channel: string = "web" "Where the order came in"
  voucher?: string "The voucher code, when the customer has one"
}

define OrderLine "One line of an order" as Structure
{
  product: string "The product"
  quantity: number "How many the customer orders"
  price: EuroAmount "The price of one"
  packing: Packing "How the product is packed"
}

define Packing "How a product is packed" as string choice ["box", "bag"]

define EuroAmount "An amount in euro" as number

define Delivery "How a parcel is delivered" as Structure
{
  fee: EuroAmount "What the delivery costs"
  days: number "Days until it arrives"
}

define OutOfStock "A product that the shop cannot deliver" as Error
{
  message: string "What went wrong"
  product: string "The product that is missing"
}
```

**Types and functions each have a name of their own.** Two types never share one (`DuplicateType`), a function never has the name of a type (`FunctionWithTypeName`), and `Error` is built in, so never define it.

The types document is the one file `data/types.data.vts`. Never write a `define` in a `.logic.vts` file.

### Build a structure value

**A construction builds a structure value from its fields.** It names the structure, and gives a value to each field in braces: `OrderLine { product: "Tea", quantity: 2, price: 3.5, packing: "box" }`. Give every field of the structure, and no other field (a field with a default or a `?` can be left out). A construction is a value: write it to an output, a local, an item of a list or a field of that structure type.

```veritas
//* Tea Line
"""Builds one line of an order: tea, sold in packs of 1, 2 or 3."""
public function tea_line {
  inputs {
    //* Packs
    quantity: number choice [1, 2, 3]
    //* Price of one
    price: EuroAmount
    //* Packing
    packing: Packing = "box"
  }
  outputs {
    //* Order line
    line: OrderLine
  }
  //* Build the line
  line = OrderLine { product: "Tea", quantity: quantity, price: price, packing: packing };
}
```

> Input `{"quantity": 2, "price": 3.5}` → Output `{"line": {"product": "Tea", "quantity": 2, "price": 3.5, "packing": "box"}}`

### Error types

An error type is a structure that a step raises: `define OutOfStock as Error { … }`, as above. Give it a `message` field, and a field for each value that a caller needs to react. A field `code` is a text, `code: string`, `code?: string` or a text choice, never a number or `| null` (`ErrorTypeWithInvalidCode`). A `throw` raises it with its fields set, and a catch clause takes it by its name (see _Sections and catch clauses_). The run result names the type and carries the fields. The built-in `Error` has a `message` and an optional `code` (read it after `has(problem.code)`): `throw "…"` raises it, and `catch (problem: Error)` takes it.

### Values of type `any`

**A value of type `any` needs a test of its kind before you use it.** The checker refuses every typed use of an untested `any` (`UntestedAny`): a field read, a calculation, a comparison, a condition, a loop over it, and a write to a target of another type. The test is `type(raw) == K`, inside a `choose`: in the branch of the test, the value has the kind `K`. A test proves the kind only: a field of a record, or an item of a list, is `any` again and needs its own test. The kinds, each with its test:

```veritas
//* Kind of a Value
"""Names the kind of a value whose shape is not known."""
public function kind_of_value {
  inputs {
    //* Raw value
    raw: any
  }
  outputs {
    //* Kind
    kind: string
  }
  //* Which kind?
  choose {
    //* Nothing
    if (type(raw) == null_type) {
      //* Say nothing
      kind = "nothing";
    }
    //* Yes or no
    if (type(raw) == bool) {
      //* Say yes or no
      kind = "yes or no";
    }
    //* A number
    if (type(raw) == number) {
      //* Say number
      kind = "number";
    }
    //* A text
    if (type(raw) == string) {
      //* Say text
      kind = "text";
    }
    //* A date
    if (type(raw) == date) {
      //* Say date
      kind = "date";
    }
    //* A length of time
    if (type(raw) == duration) {
      //* Say duration
      kind = "duration";
    }
    //* A list
    if (type(raw) == list) {
      //* Say list
      kind = "list";
    }
    //* A record
    if (type(raw) == map) {
      //* Test the value field too
      kind = type(raw.value) == number ? "record with a number" : "record";
    }
    //* Anything else
    else {
      //* Say other
      kind = "other";
    }
  }
}
```

> Input `{"raw": 12}` → Output `{"kind": "number"}`
> Input `{"raw": "12"}` → Output `{"kind": "text"}`
> Input `{"raw": true}` → Output `{"kind": "yes or no"}`
> Input `{"raw": null}` → Output `{"kind": "nothing"}`
> Input `{"raw": [1, 2]}` → Output `{"kind": "list"}`
> Input `{"raw": {"value": 1}}` → Output `{"kind": "record with a number"}`
> Input `{"raw": {"value": "1"}}` → Output `{"kind": "record"}`

**Give a loop item the element type, never `any`.** `for (line in order.lines)` with `line: OrderLine` reads `line.price` with no test.

## Steps

### Assignment and `assign { }`

An assignment writes one name: `total = price * quantity;`. `total += x;` is `total = total + x;`, and so are `-=`, `*=` and `/=`. A grouped assignment writes several names in one step, `assign { a = …; b = …; }`. It holds writes only, never a call.

```veritas
//* Split a Bill
"""Splits a bill between people and gives the rest that does not divide."""
public function split_bill {
  inputs {
    //* Bill in cents
    cents: number
    //* People
    people: number
  }
  outputs {
    //* Share in cents
    share: number
    //* Rest in cents
    rest: number
  }
  //* Share and rest
  assign {
    share = math.floor(cents / people);
    rest = cents % people;
  }
}
```

> Input `{"cents": 1000, "people": 3}` → Output `{"share": 333, "rest": 1}`

### Change part of a value

A step can write a field, a position or a key: `sale.channel = "shop";`, `sale.lines[0].packing = "bag";`, `codes[at] = "none";`, `prices["tea"] = 3;`. A write to the item of a `for (line in lines)` loop changes the list.

```veritas
//* Sale Prices
"""Takes a percentage off the price of every line of an order, and gives the order a sale voucher."""
public function sale_prices {
  inputs {
    //* Order
    order: Order
    //* Percent off
    percentOff: number
  }
  outputs {
    //* Order at sale prices
    sale: Order
  }
  locals {
    //* Order line
    line: OrderLine
  }
  //* Start from the order
  sale = order;
  //* Each line
  for (line in sale.lines) {
    //* Take the percentage off
    line.price -= line.price * percentOff / 100;
  }
  //* Sale voucher
  sale.voucher = "SALE-" + string(percentOff);
}
```

> Input `{"order": {"customer": "Ada", "lines": [{"product": "Lamp", "quantity": 1, "price": 40, "packing": "box"}]}, "percentOff": 10}` → Output `{"sale": {"customer": "Ada", "lines": [{"product": "Lamp", "quantity": 1, "price": 36, "packing": "box"}], "channel": "web", "voucher": "SALE-10"}}`

### Decisions: `choose`

Every condition is a branch of a `choose`: there is no `if` on its own and no `else if`. The `choose` takes the first branch whose condition is true. A last `else` takes every other case. A branch holds any steps, also a `choose` or `return;`.

### Decision tables: `decide first`

A decision table maps its input columns to its output columns. The header names the input columns (a name or a condition), then `->` once, then the output columns: an output, or a field of an output (`delivery.fee`). `decide first` takes the first row that matches. An input cell is one fixed value, or `any` for every value; a condition goes into the header. An output cell is a value or an expression (`5 + weight * 0.5`), never `any` (`CellForm`). Every row has one cell for each column (`RowArity`).

**End the table with a row of `any` cells, so that every input finds a row.** A row for each value of a choice is not enough for the checker: write the last value as `any`. When no answer is true for the rest, as for a free text, do not invent one: leave the row out, and give the output a default or a `?`.

**When every condition of a `choose` compares a value with `==` to give an output, write a decision table instead.** Keep `choose` for ranges, computed conditions and mixed cases.

```veritas
//* Delivery of a Parcel
"""Gives the fee and the days of the delivery of a parcel by its zone and its weight. A parcel at home over 10 kilograms pays 5 and 0.5 for each kilogram."""
public function parcel_delivery {
  inputs {
    //* Zone
    zone: string choice ["home", "eu", "world"]
    //* Weight in kilograms
    weight: number
  }
  outputs {
    //* Delivery
    delivery: Delivery = {"fee": 0, "days": 0}
  }
  //* Fee and days by zone and weight
  decide first
  | zone | weight > 10 | -> delivery.fee | delivery.days |
  | --- | --- | --- | --- |
  | "home" | false | 5 | 2 |
  | "home" | true | 5 + weight * 0.5 | 2 |
  | "eu" | any | 12 | 4 |
  | any | any | 25 | 7 |
}
```

> Input `{"zone": "home", "weight": 12}` → Output `{"delivery": {"fee": 11, "days": 2}}`
> Input `{"zone": "eu", "weight": 3}` → Output `{"delivery": {"fee": 12, "days": 4}}`
> Input `{"zone": "world", "weight": 1}` → Output `{"delivery": {"fee": 25, "days": 7}}`

### Loops

**A loop item, a loop position and a counter are locals.** Declare each in `locals { }` with its type.

- `for (line in order.lines) { … }` takes each item of a list, as `priced_order` shows. It takes nothing but a list (`NotIterable`): declare such data as `list of T`, never as a map or a text.
- `for (owner, at in owners) { … }` also gives the position of the item, from `0`, as `find_voucher` shows.
- `for (year = 0; year < years; year = year + 1) { … }` counts.
- `while (left > 0) { … }` runs while its condition is true.
- `break;` ends the nearest loop. `continue;` starts the next pass of the nearest loop.

```veritas
//* Grow a Saving
"""Adds the interest of each year to a saving, rounded to cents, and gives the balance as text with two places."""
public function grow_saving {
  inputs {
    //* Saving
    saving: number
    //* Interest rate in percent
    rate: number
    //* Years
    years: number
  }
  outputs {
    //* Balance
    balance: number
    //* Balance as text
    text: string
  }
  locals {
    //* Year
    year: number
  }
  //* Start with the saving
  balance = saving;
  //* Each year
  for (year = 0; year < years; year = year + 1) {
    //* Add the interest, in cents
    balance = math.round(balance * (100 + rate)) / 100;
  }
  //* Two places
  text = "%.2f".format([balance]);
}
```

> Input `{"saving": 1000, "rate": 2.5, "years": 2}` → Output `{"balance": 1050.63, "text": "1050.63"}`
> Input `{"saving": 1000, "rate": 10, "years": 2}` → Output `{"balance": 1210, "text": "1210.00"}`

```veritas
//* Days of Stock
"""Counts the days until the stock runs out. On a day the shop is closed, no units are used."""
public function days_of_stock {
  inputs {
    //* Units in stock
    stock: number
    //* Units used on an open day
    perDay: number
    //* Days of the week the shop is closed
    closed: list of number choice [0, 1, 2, 3, 4, 5, 6]
  }
  outputs {
    //* Days
    days: number = 0
  }
  locals {
    //* Units left
    left: number
  }
  //* Start with the stock
  left = stock;
  //* Until the stock runs out
  while (left > 0) {
    //* Next day
    days += 1;
    //* Shop closed?
    choose {
      //* Closed on that weekday
      if ((days % 7) in closed) {
        //* No units used
        continue;
      }
    }
    //* Use the units of the day
    left -= perDay;
  }
}
```

> Input `{"stock": 10, "perDay": 2, "closed": [6, 0]}` → Output `{"days": 5}`
> Input `{"stock": 12, "perDay": 2, "closed": [6, 0]}` → Output `{"days": 8}`

### Calls

A function calls another function of the project by its **declared name** (`function line_price`), never by its label: `priced = line_price(line: line);`. Each value goes to an input by name, and an optional input of the callee can be left out. The call gives the whole output record of the callee: declare the result in `locals { }` as a local with no type (`priced`), and read each output from it (`priced.price`). A call is a step of its own: it is never inside an expression (`nested-call`).

The helper:

```veritas
//* Line Price
"""Gives the price of one line of an order: the quantity times the price of one."""
function line_price {
  inputs {
    //* Order line
    line: OrderLine
  }
  outputs {
    //* Price of the line
    price: number
  }
  //* Quantity times price
  price = line.quantity * line.price;
}
```

It is private: it carries no `public` modifier, so it is not an endpoint. The caller:

```veritas
//* Priced Order
"""Prices each line of an order with the line price blueprint, and adds the prices up. A voucher takes 10 percent off."""
public function priced_order {
  inputs {
    //* Order
    order: Order
  }
  outputs {
    //* Total
    total: EuroAmount = 0
  }
  locals {
    //* Order line
    line: OrderLine
    //* Priced line
    priced
  }
  //* Each line
  for (line in order.lines) {
    //* Price the line
    priced = line_price(line: line);
    //* Add the price
    total += priced.price;
  }
  //* Voucher discount
  total = has(order.voucher) ? total * 0.9 : total;
}
```

> Input `{"order": {"customer": "Ada", "lines": [{"product": "Tea", "quantity": 2, "price": 3.5, "packing": "box"}, {"product": "Cake", "quantity": 1, "price": 4, "packing": "bag"}]}}` → Output `{"total": 11}`
> Input `{"order": {"customer": "Ada", "voucher": "V-10", "lines": [{"product": "Cake", "quantity": 1, "price": 4, "packing": "bag"}]}}` → Output `{"total": 3.6}`

**A call result never goes to a structure**, not even when the outputs of the callee have the names of its fields. Build the structure with a construction from the outputs of the result: `parts = split_line(text: text);`, then `line = OrderLine { product: parts.product, quantity: parts.quantity, price: parts.price, packing: parts.packing };`. Never write `line = parts;` or `lines[at] = parts;`, or the result to a structure field.

### Raising an error

`throw` ends the run with an error, unless a section on the way out catches it.

- `throw "The age is below zero";` raises the built-in `Error` with that message. The message can be computed: `throw "Missing: " + field;`.
- `throw "…" code "NEGATIVE_AGE";` sets the `code` of the error, for a test or an API client. The code is a fixed text in quotes. A catch clause takes an error by its type, never by its code.
- `throw OutOfStock { message: "Out of stock", product: product };` raises an error type of the types document, with its fields. Its code is its field `code`, never a `code` clause (`CodeClauseOnErrorValue`). `throw failure;` raises the error in an error-typed local.
- A value of type `any` needs its test before a `throw` too (`UntestedAny`).

**A fault is not a failure.** A division by zero or a read of a missing list position ends the run, and no `catch` takes it, not even `any`. Test the divisor or the size first.

```veritas
//* Adult Check
"""Says whether a person is an adult, and refuses an age below zero."""
public function adult_check {
  inputs {
    //* Age in years
    age: number
  }
  outputs {
    //* Adult
    adult: bool
  }
  //* Valid age?
  choose {
    //* Below zero
    if (age < 0) {
      //* Refuse the age
      throw "The age " + string(age) + " is below zero" code "NEGATIVE_AGE";
    }
  }
  //* 18 or older
  adult = age >= 18;
}
```

> Input `{"age": 20}` → Output `{"adult": true}`
> Input `{"age": 12}` → Output `{"adult": false}`

An age of `-5` raises `Error` with the message `The age -5 is below zero` and the code `NEGATIVE_AGE`.

### Sections and catch clauses

A section groups the steps of one business step: `section "Title" { """Description""" … }`. Its title is its label, and its description is required. A section can hold sections: past about 15 to 20 statements, split it into subsections at the phase boundaries.

A `catch` clause after the closing brace of a section catches an error that its steps raise: `catch (problem: OutOfStock) { … }`. Its name (`problem`) is a local of the function, with the error type. A label and a description come first, then the steps. A section can have several clauses: the first that matches takes the error, so put `any` last. `throw problem;` in a clause raises the error again, with its fields. After a clause, the run goes on after the section.

**A brief that says "if X fails, do Y" asks for a catch, and only such a brief does.** Put the call that can fail in a section, read the types document first, and catch the error type of the helper by its name; the clause sets the fallback outputs. `catch (problem: any)` also takes the failures you have no answer for, and those belong to the caller.

The helper raises the errors:

```veritas
//* Check Stock
"""Gives the units in stock. It refuses a product that is out of stock, and a count below zero."""
function check_stock {
  inputs {
    //* Product
    product: string
    //* Units in stock
    inStock: number
  }
  outputs {
    //* Units available
    available: number
  }
  //* Any left?
  choose {
    //* Count below zero
    if (inStock < 0) {
      //* Refuse the count
      throw "No valid stock count for " + product;
    }
    //* None left
    if (inStock == 0) {
      //* Refuse the product
      throw OutOfStock { message: "Out of stock", product: product };
    }
  }
  //* Give the stock
  available = inStock;
}
```

The caller catches one of them, and passes the other on:

```veritas
//* Reserve a Product
"""Reserves the units in stock of a product, or reserves nothing when it is out of stock."""
public function reserve_product {
  inputs {
    //* Product
    product: string
    //* Units in stock
    inStock: number
  }
  outputs {
    //* Units reserved
    reserved: number
    //* Note
    note: string
  }
  locals {
    //* Stock answer
    checked
    //* Stock problem
    problem: OutOfStock
    //* Other failure
    failure: Error
  }
  section "Reserved Units" {
    """Asks the stock check for the product and reserves every unit it gives. When the product is out of stock, the order reserves nothing and names the product."""
    //* Ask the stock
    checked = check_stock(product: product, inStock: inStock);
    //* Reserve all units
    assign {
      reserved = checked.available;
      note = "Reserved";
    }
  } catch (problem: OutOfStock) {
    //* Out of stock
    """Reserves nothing and says which product is missing."""
    //* Reserve nothing
    assign {
      reserved = 0;
      note = "Out of stock: " + problem.product;
    }
  } catch (failure: Error) {
    //* Bad stock data
    """Passes a bad stock count on to the caller, with its message."""
    //* Raise it again
    throw failure;
  }
}
```

> Input `{"product": "Tea", "inStock": 5}` → Output `{"reserved": 5, "note": "Reserved"}`
> Input `{"product": "Tea", "inStock": 0}` → Output `{"reserved": 0, "note": "Out of stock: Tea"}`

**Write a section title like the heading of a document.** Section titles and `catch` labels are the outline of the blueprint: name the business rule or the result, so that a reader finds it.

- Write 2 to 5 words, a noun phrase by default: `Debt-to-Income Capacity`, `Rest Between Duty Days`. Use a short verb only when the action carries the meaning: `Apply the Lower Amount`.
- Do not start a title with a verb that only names the step (`Assess…`, `Validate…`), and do not write step numbers, long chains of "and" or jargon (`Stitch…`).
- Name a `catch` clause after the failure: `//* Missing income data`, not `//* Catch`.
- Write an English section title in Title Case, and other languages with their usual capitals. When you edit, match the titles of the sibling sections.

| Bad | Good |
| --- | --- |
| `Assess Debt-to-Income Capacity` | `Debt-to-Income Capacity` |
| `Assign Credit Tier and Recommended Rate` | `Credit Tier and Rate`, or two sections |
| `Stitch violations into canonical spec order` | `Violation Order` |

**A section description captures the business rule and its context**, in 2 to 3 sentences on this section only (1 to 2 for simple setup, validation, or lookups). A reader with expressions hidden or sections collapsed should understand what rule applies and why — without the text mechanically replaying every step, variable, or table row. Include context the code cannot express when grounded in the brief or domain (e.g. business intent, trade-offs, sources or policies, technical limits, scope assumptions, or ordering with other sections); never invent citations or filler.

| | Bad | Good |
| --- | --- | --- |
| Substantive | "Calculates the tax" | "Applies the progressive CO2 tariff above 95 g/km for cars registered from 2021 onward" |
| Rule + context, not code replay | Walks every variable, step, and table row in order | Summarises the rule and explains why a non-obvious condition, limit, or order matters |
| Grounded | Invents a policy number or writes "ensures fair pricing" | Cites sources, constraints, or scope limits only when present in the brief or domain |

### `return` and `disabled`

- `return;` ends the function. It takes no value: write the outputs first. A function also ends after its last step.
- `disabled` before a step switches the step off: `disabled total = total * 0.9;`. The checker still reads it, and the run skips it.

## Expressions

| Form | Example |
| --- | --- |
| Arithmetic and brackets | `(price + fee) * 2`, `total / count` |
| Remainder | `cents % people` |
| Comparison | `<`, `<=`, `>`, `>=`, `!=`, `==` |
| Logic | `&&`, `\|\|`, `!` |
| The conditional | `c ? a : b` |
| Membership | `x in xs`, `"tea" in prices` |
| Texts joined | `"Hello " + name` |
| Lists joined | `xs + [x]`, `a + b` |
| A list, read by position | `[low, high][0]` |
| A structure value | `Small{a: x}` |
| A field, a position, a key | `order.customer`, `codes[at]`, `prices["tea"]` |
| A library call | `size(names)`, `math.round(x)`, `name.trim()`, `xs.map(x, x * 2)` (see `veritas-functions.md`) |

- A number is an exact decimal, never a binary fraction. Round to cents with `math.round(x * 100) / 100`: a tie goes away from zero (2.5 gives 3, -2.5 gives -3). `"%.2f".format([x])` gives a text with two places ("2.35").
- `%` takes the sign of the left value: `-5 % 3` gives -2, `5 % -3` gives 2.
- `+` takes two values of one kind (two numbers, two texts or two lists), or a timestamp and a duration; any other pair is `TypeMismatch`. Write `"Total: " + string(x)` for a number `x`.
- A text choice has no rank: `tier < "gold"` compares the spellings. Rank the values with a decision table.

### Pick a value, test a member

**Pick one of two values with `c ? a : b`.** It gives `a` when `c` is true, else `b`. A decision with more than two cases, or a branch that writes more than one name, stays a `choose`. Never nest a conditional.

**Test a member of a list or a key of a map with `in`.** `x in xs` is true when the list `xs` holds `x`; `"tea" in prices` when the map has that key. For a text, write `s.contains(t)`.

```veritas
//* Member Price
"""Gives the price that a customer pays: a member pays 90 percent of the list price."""
public function member_price {
  inputs {
    //* Customer
    customer: string
    //* Members
    members: list of string
    //* List price
    price: number
  }
  outputs {
    //* Price
    total: number
  }
  //* Price
  total = customer in members ? price * 0.9 : price;
}
```

> Input `{"customer": "Ada", "members": ["Bob", "Ada"], "price": 100}` → Output `{"total": 90}`
> Input `{"customer": "Eve", "members": ["Bob"], "price": 100}` → Output `{"total": 100}`

### Build a list

**Build a list from another list with `map` or `filter`.** The name of the macro is a local with the element type:

```veritas
//* Large Orders
"""Keeps the amounts above a limit, and gives every amount with the tax added."""
public function large_orders {
  inputs {
    //* Amounts
    amounts: list of number
    //* Limit
    limit: number
  }
  outputs {
    //* Amounts above the limit
    large: list of number
    //* Amounts with tax
    withTax: list of number
  }
  locals {
    //* Amount
    amount: number
  }
  //* Both lists
  assign {
    large = amounts.filter(amount, amount > limit);
    withTax = amounts.map(amount, amount * 1.2);
  }
}
```

> Input `{"amounts": [10, 50, 200], "limit": 40}` → Output `{"large": [50, 200], "withTax": [12, 60, 240]}`

**Add an item with `xs = xs + [x];`, and join two lists with `all = a + b;`.** Both sides of `+` are lists of one element type, so write the item in brackets. Add item by item in a loop only when an item depends on the items before it:

```veritas
//* Orders in Budget
"""Takes each order that still fits the budget, in the order of the list, and puts the rush orders first."""
public function orders_in_budget {
  inputs {
    //* Amounts
    amounts: list of number
    //* Rush amounts
    rush: list of number
    //* Budget
    budget: number
  }
  outputs {
    //* Taken amounts
    taken: list of number = []
    //* Rush and taken amounts
    all: list of number
  }
  locals {
    //* Amount
    amount: number
    //* Spent so far
    spent: number = 0
  }
  section "Amounts Within Budget" {
    """Goes through the amounts in their order and takes each one that still fits the budget. An amount that does not fit is skipped, and a later, smaller one can still fit."""
    //* Each amount
    for (amount in amounts) {
      //* Does it fit?
      choose {
        //* Within the budget
        if (spent + amount <= budget) {
          //* Take it
          assign {
            taken = taken + [amount];
            spent += amount;
          }
        }
      }
    }
  }
  section "Rush Order Priority" {
    """Joins the rush amounts and the taken amounts into one list. The rush amounts come first, in their own order."""
    //* Join the lists
    all = rush + taken;
  }
}
```

> Input `{"amounts": [30, 50, 20], "rush": [5], "budget": 60}` → Output `{"taken": [30, 20], "all": [5, 30, 20]}`
> Input `{"amounts": [], "rush": [], "budget": 10}` → Output `{"taken": [], "all": []}`

### Forms the product refuses

**Do not use a form that the product refuses.** Write the form on the right:

| Refused | Write instead |
| --- | --- |
| `and`, `or` | `&&`, `\|\|` |
| `===` | `==` |
| `t?: T` on a local | `t: T \| null` |
| A call inside `assign { }` | The call as a step of its own |
| `var t = …;` | `t: T` in `locals { }`, then `t = …;` |
| A contract as a signature, `function f(a: number) -> r` | `inputs { }` and `outputs { }` |
| A type word that `veritas-functions.md` does not list | A listed type word, or a structure |
| A `//` comment | A `//*` label or a `"""` description |
| `math.round(x, 2)` | `math.round(x * 100) / 100` |
| `to_text(x, 2)` | `"%.2f".format([x])` |
| `now()` | An input `asOf: date` |
