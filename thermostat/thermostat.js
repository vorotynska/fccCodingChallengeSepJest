// termostat.js
function adjustThermostat(temp, target) {
    let message = ""
    temp < target ? message = "heat" :
        temp > target ? message = "cool" :
        message = "hold"
    return message
}

console.log(adjustThermostat(68, 72)) //  should return "heat"
console.log(adjustThermostat(-20.5, -10.1)) // "heat"
console.log(adjustThermostat(100, 99.9)) // "cool"