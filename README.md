# Unit Converter

A fast, phone-friendly unit converter built with plain HTML, CSS and JavaScript. No frameworks and no build step.

**Live demo:** https://unit-converter-vert-eta-75.vercel.app

### Home page on phone
![Home page on phone](docs/home-phone.png)

### Length page on laptop
![Length page on laptop](docs/length-laptop.png)

## Features

- Five converters on one site, each with its own page
- A floating menu to jump between converters, which closes when you tap outside it or press Escape
- Results with thousands separators and up to 12 significant digits
- Scientific notation for very large and very small results
- Clear messages for an empty box or a result that is too large to show
- Negative values are accepted, so temperatures below zero work
- A layout designed to fit one screen on phones, and to stay centred on a laptop

| Converter | Units |
|---|---|
| Length | kilometre, metre, centimetre, millimetre, foot |
| Mass | kilogram, tonne, gram, pound, ounce |
| Speed | kilometre per hour, mile per hour, metre per second, knot, foot per second |
| Temperature | Celsius, Fahrenheit, Kelvin |
| Time | millisecond, second, minute, hour, day, week, month, year |

## Run it locally

The scripts are ES modules (`type="module"`). Browsers block modules when a page is opened straight from the folder, so double-clicking `index.html` will not work. Serve the folder instead.

**With VS Code**

1. Clone the repository:
   ```bash
   git clone https://github.com/promisegw20/unit-converter.git
   ```
2. Open the folder in VS Code and install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**. It opens at `http://127.0.0.1:5500`.

**With Python**

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```
unit-converter/
├── index.html             Home page with links to every converter
├── length.html            One page per converter, all built from the same blueprint
├── mass.html
├── speed.html
├── temperature.html
├── time.html
├── css/
│   └── style.css          All styles
├── fonts/                 Poppins (Regular, Medium, SemiBold, Bold)
├── icons/                 SVG icons
├── js/
│   ├── units.js           Data only: one table of units per converter
│   ├── converter.js       The conversion maths
│   ├── setupConverter.js  Shared page behaviour: read, check, convert, format, show
│   ├── length.js          One small script per converter page
│   ├── mass.js
│   ├── speed.js
│   ├── temperature.js
│   ├── time.js
│   └── script.js          The menu
├── README.md
└── DESIGN.md              Why the code is built this way
```

## How it works

Every conversion goes through one base unit. A number is converted into the base unit first, then from the base unit into the target. Each converter therefore needs one table with one number per unit, instead of a formula for every pair of units.

Temperature cannot be converted by multiplying, because the scales start at different points. Each temperature unit instead holds two small functions that go to and from Celsius.

One shared function, `setupConverter`, wires up every page. Each page script only chooses which table to use. See [DESIGN.md](DESIGN.md) for the reasoning behind each decision.

## Built with

- HTML
- CSS (custom properties, grid, flexbox)
- JavaScript (ES modules)
- Poppins font

## Known limits

- There is no check for temperatures below absolute zero.
- A month is treated as one twelfth of a 365-day year, and a year as 365 days.
- The styled dropdown list may fall back to the browser's default look in some browsers.
- The menu markup is repeated in each HTML file.

## Author

Built by Promise Godwin ([@promisegw20](https://github.com/promisegw20)).