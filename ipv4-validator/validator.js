// validator.js
function isValidIPv4(ipv4) {
    return /^((25[0-5]|(2[0-4]|1\d|[1-9]|)\d)\.?\b){4}$/.test(ipv4);
}

console.log(isValidIPv4("255.01.50.111")); // false
console.logisValidIPv4("192.168.1.1")