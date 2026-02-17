import person from "./person.js";

let person1 = new person("Mike", "Mkhululwa", "9203304402211");

//console.log(person1); //id will say undefined
console.log(person1.getDetailsAccess()); 

//console.log(person1.getDetailsAccess(), person1.); //you will not get the no access because it is not defined
