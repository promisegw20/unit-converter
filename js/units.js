export const lengthUnits = { 
    kilometre: 1,
    metre: 0.001,
    centimetre: 0.00001,
    millimetre: 0.000001,
    foot: 0.0003048,
}

export const massUnits = {
    kilogram: 1,
    tonne: 1000,
    gram: 0.001,
    pound: 0.45359237,
    ounce: 0.028349523125,
}

export const speedUnits = {
    'kilometre-per-hour': 1,
    'mile-per-hour': 1.609344,
    'metre-per-second': 3.6,
    knot: 1.852,
    'foot-per-second': 1.09728,
}

export const temperatureUnits = {
    celsius: {
        toBase: (c) => c,
        fromBase: (c) => c,
    },
    fahrenheit: {
        toBase: (f) => { return (f - 32) * 5 / 9 },
        fromBase: (c) => { return (c * 9 / 5) + 32 },
    },
    kelvin: {
        toBase: (k) => { return k - 273.15 },
        fromBase: (c) => { return c + 273.15 }
    }
}

export const timeUnits = {
    millisecond: 0.001,
    second: 1,
    minute: 60,
    hour: 3600,
    day: 86400,
    week: 604800,
    month: 2628000,
    year: 31536000,
} 