// acronym.js
function buildAcronym(str) {
    const arr = str.split(" ")
    let acronymBuilder = "";
    acronymBuilder = arr[0].slice(0, 1).toUpperCase();

    const ignoreWorlds = ["a", "for", "an", "and", "by", "of"];
    for (let i = 1; i < arr.length; i++) {
        if (!ignoreWorlds.includes(arr[i])) {
            acronymBuilder += arr[i].slice(0, 1).toUpperCase();
        }
    }
    return acronymBuilder;
}

console.log(buildAcronym("Search Engine Optimization")); // "SEO"
console.log(buildAcronym("Frequently Asked Questions")); // "FAQ"
console.log(buildAcronym("National Aeronautics and Space Administration")) // "NASA"
console.log(buildAcronym("For your information")) //FYI