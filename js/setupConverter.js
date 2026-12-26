import { convert } from "./converter.js";

export function setupConverter(units, convertValue = convert) {
    const inputValue = document.getElementById('collectValue');
    
    const fromSelect = document.getElementById('fromUnit');
    
    const toSelect = document.getElementById('toUnit');
    
    const resultBox = document.getElementById('showResult');
    
    const significantDigits = 10;
    
    const convertButton = document.getElementById('convertBtn');
    convertButton.addEventListener('click', () => {
        const number = inputValue.valueAsNumber;
        const from = fromSelect.value;
        const to = toSelect.value;
    
        if (Number.isFinite(number)) {
            const result = convertValue(number, from, to, units)
            const size = Math.abs(result)
            let displayFormat;
    
            if (Number.isFinite(result)) {
                if (size > 1e15 || (size <= 1e-6 && size !== 0)) {
                    displayFormat = { notation: 'scientific', maximumSignificantDigits: significantDigits }
                } else {
                    displayFormat = { maximumSignificantDigits: significantDigits }
                }
    
                resultBox.value = result.toLocaleString(undefined, displayFormat)
    
            } else {
                resultBox.value = 'Number too large!'
            }
    
        } else {
            resultBox.value = 'Enter a number!'
        }
    })
}