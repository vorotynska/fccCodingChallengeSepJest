// capitalizer.js
function capitalize(paragraph) {
    return paragraph.replace(
        /(^\s*[a-zа-я])|([.!?]+[\s]*[a-zа-я])/gi,
        match => match.toUpperCase()
    );
}

module.exports = {
    capitalize
};

console.log(capitalize("this is a simple sentence."));
// should return "This is a simple sentence."

console.log(capitalize("hello world. how are you?"));
// should return "Hello world. How are you?

console.log(capitalize("crazy!!!strange???unconventional...sentences."));
// should return "Crazy!!!Strange???Unconventional...Sentences."

console.log(
    capitalize("hello world. how are you? i'm fine! really!! ok?? great.")
);