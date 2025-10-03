// header.js
function getHeadings(csv) {
    let headings = [];
    let arr = csv.split(",").forEach(item => {
        headings.push(item.trim());
    })
    return headings;
}

console.log(getHeadings("name,age,city"));
//  should return ["name", "age", "city"]
console.log(getHeadings("first name,last name,phone"));
// should return ["first name", "last name", "phone"]
console.log(getHeadings("username , email , signup date "));
// should return ["username", "email", "signup date"]


function getLongestWord(sentence) {
    let a = sentence.replace(/\./g, '').split(" ");
    let max = 0;
    let longer = ''
    for (let i = 0; i < a.length; i++) {
        if (a[i].length > max) {
            max = a[i].length;
            longer = a[i];
        }
    }
    return longer;
}

console.log(getLongestWord("coding is fun"));
// should return "coding"

console.log(getLongestWord("Coding challenges are fun and educational."));
// should return "educational"