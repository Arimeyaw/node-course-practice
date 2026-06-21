const chalk = require('chalk')
const validator = require('validator')
const getNotes = require("./notes")

const msg = getNotes()

console.log(msg)

console.log(
  validator.isEmail("@gmail.com"),

  validator.isURL("https://www.google.com"),
);

const greenMsg = chalk.bold("warning!");
console.log(greenMsg);

console.log(chalk.green.bgRed.bold("Error!"));
























// const add = require("./utils.js");
// const sum = add(10,-5)
// console.log(sum)

