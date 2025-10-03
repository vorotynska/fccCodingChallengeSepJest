// format.js
function formatNumber(number) {
    let a = number.slice(1, 4);
    let b = number.slice(4, 7)
    return number.replace(/^(\d)(\d{3})(\d{3})/, `+${number[0]} (${a}) ${b}-`);
}

//  /^\+(\d+)\s\((\d{3})\)\s(\d{3})-(\d{4})$/

console.log(formatNumber("05552340182"));
//"+0 (555) 234-0182"