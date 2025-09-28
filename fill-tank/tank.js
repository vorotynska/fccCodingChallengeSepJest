//tank.js
function costToFill(tankSize, fuelLevel, pricePerGallon) {
    const needed = tankSize - fuelLevel;
    const cost = needed * pricePerGallon;
    return `$${cost.toFixed(2)}`;
}