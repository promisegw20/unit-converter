# Design notes

README.md says what this project is. This file says why it is built the way it is. Each decision lists the choice, the problem it solves, the alternatives, and what it costs.

## 1. Convert through a base unit

**Decision.** Every conversion runs in two steps: the amount goes into the base unit, then from the base unit into the target.

```js
amount * table[fromUnit] / table[toUnit]
```

**Why.** Five units have 20 possible pairs. A formula for every pair means 20 formulas to write, check and keep consistent. With a base unit, each unit needs one number, and adding a unit means adding one line.

**Alternatives.** A formula per pair (too many); a full table of every pair (the same problem in a different shape).

**Trade-off.** Two operations per conversion instead of one, which is invisible at this size. A wrong number in the table is wrong in every direction, so each value was checked against a fact I know.

## 2. What the table numbers mean, and how the tables are named

**Decision.** Each value answers "how many base units equal one of this unit?" The base unit itself is `1`. Tables are named after the category (`lengthUnits`, `massUnits`, `speedUnits`, `timeUnits`, `temperatureUnits`), not after the base unit.

| Table | Base unit |
|---|---|
| `lengthUnits` | kilometre |
| `massUnits` | kilogram |
| `speedUnits` | kilometre per hour |
| `timeUnits` | second |
| `temperatureUnits` | Celsius |

**Why.** A name like `toKM` stops being true if the base unit ever changes. A category name stays true, and the base unit is recorded here instead.

**Trade-off.** The base unit is not visible in the name, so this table has to be kept up to date.

**Exact values.** Factors use exact definitions, not rounded ones: a foot is 0.3048 m, a pound is 0.45359237 kg, an ounce is 0.028349523125 kg, and a mile per hour is 1.609344 km/h. Shorter values leak visible errors into the results.

**Keys match the HTML.** Table keys must be spelled exactly like each `<option value="...">`. A mismatch gives `undefined`, then `NaN`, with no error message.

## 3. Temperature uses functions, not numbers

**Decision.** Each unit holds two functions, `toBase` and `fromBase`, with Celsius as the base. The conversion function runs the from-unit's `toBase`, then the to-unit's `fromBase`.

| From | To | Formula |
|---|---|---|
| Fahrenheit | Celsius | `(F - 32) * 5 / 9` |
| Celsius | Fahrenheit | `C * 9 / 5 + 32` |
| Kelvin | Celsius | `K - 273.15` |
| Celsius | Kelvin | `C + 273.15` |

**Why.** The scales start at different places (0 °C is 32 °F is 273.15 K), so multiplying alone cannot convert them. A table of numbers cannot hold an offset; a function can.

**How it was checked.** 0 °C = 32 °F, 100 °C = 212 °F, and -40 °C = -40 °F, which is the one point where both scales agree and catches a wrong scale factor.

**Trade-off.** Temperature does not share the multiply-based conversion function, so there are two converting functions.

## 4. One shared page function

**Decision.** `setupConverter(units, convertValue = convert)` finds the page elements, listens for the Convert button, reads and checks the input, converts, formats and shows the result. Each page script is a few lines: import the function and its table, then call it.

Temperature passes a second argument, `convertTemperature`. The other four pages pass only a table, and the default parameter supplies `convert`.

**Why.** The five pages were identical apart from their table. Copy-pasting meant one fix had to be made five times.

**Why it works.** `convert` and `convertTemperature` take the same four arguments in the same order (amount, from-unit, to-unit, table), so the page code does not care which one it calls. The click handler still sees `units` and `convertValue` after `setupConverter` has returned, because functions remember the names that were visible where they were written (a closure).

**Alternatives.** Copy the script into every page; make `convert` guess from the table's shape whether to multiply or call functions; convert all five tables to functions.

**Trade-off.** One file now affects every page, so each change is tested on all five.

## 5. Checks and display rules

**Input.** The number box is `type="number"` with `step="any"`, and the script reads `valueAsNumber`. An empty box gives `NaN`, which is the right signal for "nothing typed". `Number("")` would have returned `0` and shown a believable answer for no input.

**Two checks.** `Number.isFinite` is run on the input and again on the result. A valid input can still produce an answer too large for JavaScript to hold, which would otherwise show as the infinity symbol.

**Formatting.** Results are shown with `toLocaleString`, limited to 12 significant digits, so floating-point noise such as `30499999.999999996` is hidden. Rounding happens only when showing the answer, never inside the maths.

**Scientific notation.** It is used when the size of the result is above `1e15`, or at or below `1e-6` but not zero. Zero is excluded so that `0` stays a plain `0`. `Math.abs` is used only to measure the size, so a negative result keeps its sign.

**Result box.** It is `type="text"` and `readonly`, because a number input cannot display thousands separators.

**Messages.** "Enter a number!" for bad input, "Number too large!" for a result that is not finite.

**Negative values.** Every converter accepts them. Temperature needs them, and one rule everywhere is easier to explain than one per page.

## 6. File and import structure

**Decision.** `converter.js` imports nothing. `units.js` holds data only. Page scripts import from both. Imports run one way.

**Why.** If two files import each other, the result is a circular import, and the errors are hard to read.

**Modules.** Scripts use `type="module"`, which defers automatically, gives each file its own private names, and lets files share code with `import` and `export`. The cost is that pages must be served, not opened from the folder.

**Case.** File names are lowercase, apart from `setupConverter.js`, and every import path matches the real file name exactly. Windows ignores capitals; Vercel runs on Linux, which does not.

## 7. Layout and styling

- **Custom properties** in `:root` for the colours and the control width, so a change happens in one place.
- **`box-sizing: border-box` on everything**, so a width includes its padding and border.
- **One screen on phones.** The body is a flex column with a minimum height of `100dvh`, and the card takes the leftover space with `flex: 1`, instead of a guessed height. `dvh` follows the phone's address bar. Spacing, the icon and the font size use `clamp()` so they shrink on short or narrow screens, and a `max-height` media query drops the tagline on very short ones.
- **Home page grid.** Two columns with `minmax(0, 1fr)`, so long words like "Temperature" cannot force a column wider. The first card spans both columns.
- **Floating menu.** The header is `position: relative` and the menu is `position: absolute` under it, so opening it does not push the page down. The link, not the list item, carries the padding, so the whole row is clickable.
- **Hover effects** are inside `@media (hover: hover)`, so touch screens do not get stuck hover states. `:active` and `:focus-visible` cover touch and keyboard users.
- **Form controls** inherit the page font (`font: inherit`), because browsers give them their own by default.

## 8. Known limits

- There is no check for temperatures below absolute zero (0 K, -273.15 °C, about -459.67 °F).
- A month is one twelfth of a 365-day year (2,628,000 seconds) and a year is 365 days. These are averages, so results for months and years are approximate.
- The styled dropdown list uses `appearance: base-select`, which not every browser supports. Where it is not supported, the browser's normal dropdown is shown.
- The menu markup is copied into six HTML files, so a change means six edits.
- Results update only when Convert is pressed, not live as the user types.

## 9. Ideas for later

- Reject temperatures below absolute zero, with a limit for each unit.
- Build the dropdown options from the tables with `Object.keys`, so the HTML and the data can never disagree.
- Add a button to swap the two units.
- Update results live as the user types.
- Generate the menu from a list in JavaScript, instead of copying it into every page.