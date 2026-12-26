export function convert(amount, fromUnit, toUnit, table) {
    return amount * table[fromUnit] / table[toUnit]
}

export function convertTemperature(amount, fromUnit, toUnit, table) {
    const inCelsius = table[fromUnit].toBase(amount);
    const answer = table[toUnit].fromBase(inCelsius);

    return answer
}