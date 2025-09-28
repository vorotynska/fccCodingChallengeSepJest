// frecuency.js
function getWords(paragraph) {
    const lower = paragraph.toLowerCase();
    const clean = lower.replace(/[,.!]/g, "");
    const words = clean.split(/\s+/).filter(Boolean);
    const freq = {};
    for (const word of words) {
        freq[word] = (freq[word] || 0) + 1;
    }

    const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
    return sorted.slice(0, 3).map(([word]) => word);
}

// module.exports = {
//     getWords
// };

console.log(getWords("Coding in Python is fun because coding Python allows for coding in Python easily while coding")); // should return ["coding", "python", "in"]
console.log(getWords("I like coding. I like testing. I love debugging!")); //["i", "like", "coding"]