const chalk = require("chalk");
const yargs = require("yargs");
const validator = require("validator");
const getNotes = require("./notes");

console.log(process.argv);


//Customize yargs version
yargs.version("1.1.0");
//add, remove, read, list

//create add command
yargs.command({
  command: "add",
  describe: "Add a new note",
  builder: { 
    title: {
        describe: 'Note title',
        demandOption: true,
        type: 'string'
    },
    body:{
        describe: 'Note body',
        demandOption: true,
        type:'string'
    }

  },
  handler: function (argv) {
    console.log("Title:" + argv.title)
    console.log("Body" + argv.body)
  },
});

//create remove command
yargs.command({
  command: "remove",
  describe: "remove a note",
  handler: function () {
    console.log("removing the note");
  },
});

//create read command 
yargs.command({
    command: 'read',
    describe: 'reading a note',
    handler: function(){
        console.log("Reading a note")
    }
})

//create a list command 
yargs.command({
    command: 'list',
    describe: 'list your note',
    handler: function(){
        console.log('listing out all the notes')
    }
})

yargs.parse() 
// console.log(yargs.argv);


//Node.js module system
// const msg = getNotes()

// console.log(msg)

// console.log(
//   validator.isEmail("@gmail.com"),

//   validator.isURL("https://www.google.com"),
// );

// const greenMsg = chalk.bold("warning!");
// console.log(greenMsg);

// console.log(chalk.green.bgRed.bold("Error!"));

// const add = require("./utils.js");
// const sum = add(10,-5)
// console.log(sum)
