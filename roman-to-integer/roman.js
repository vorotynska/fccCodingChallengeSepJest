// roman.js

function parseRomanNumeral(numeral) {
    const romanMap = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };

    let int = 0;

    for (let i = 0; i < numeral.length; i++) {
        const current = romanMap[numeral[i]];
        const next = romanMap[numeral[i + 1]];

        // If the current is less than the next → subtract
        if (next && current < next) {
            int -= current;
        } else {
            int += current;
        }
    }
    return int;
}

console.log(parseRomanNumeral('III'))