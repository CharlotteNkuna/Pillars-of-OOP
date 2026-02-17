
class munhu{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    //method 
    talk(){
        return (`${this.name}, ${this.age}`)
    }
}

let munhu1 = new munhu("Charlotte", "29");

console.log("The person's details are: " + munhu1.talk());



//abstraction

class person{
    constructor(name, surname, id) {
        this.name = name;
        this.surname = surname;
        this.id = id;
        
    }
    //method
    fetchDetails(){
        return(`The student's details are: ${this.name}, ${this.surname}`)
    }
}

let person1 = new person("Charlotte", "Nkuna", "(60000001111101");
console.log(person1.fetchDetails());