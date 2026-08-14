const fs = require("fs");

// const book = {
//     title: 'Ego is the Enemy',
//     author: ' Ryan Holiday'
// }

// //it take in object or array and return the json string representation
// const bookJson = JSON.stringify(book);

// fs.writeFileSync('1-json.json', bookJson)

const dataBuffer = fs.readFileSync('1-json.json')
console.log(dataBuffer.toString())

// parse takes json data and convert it into an object
// const parsedData = JSON.parse(bookJson);
// console.log(bookJson);
// console.log(parsedData.author);
