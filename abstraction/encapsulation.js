import person from "./person.js";

let person2 = new person("Michael", "Mkwanazi");
person2.add_address("Johannesburg"); //injected address

console.log(person2.getAddress())
