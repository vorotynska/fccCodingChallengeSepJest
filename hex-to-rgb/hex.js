// hex.js
const val = rgb.match(/\d+/g).map(Number);
const hex = val.map(num => {
    return num.toString(16).padStart(2, "0");
})
return "#" + hex.join("");