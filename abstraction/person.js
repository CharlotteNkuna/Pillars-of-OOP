//this is a class template

export default class person{
    //building our data structure
    constructor(firstname, surname,Id) {
        this.firstname = firstname;
        this.surname = surname;
        this.Id = Id;

        //
        let noAccess = function() {
            return (`These are all details of a person ${this.firstname}, 
                ${this.surname}, 
                ${this.Id}`)
        }
        
    } 

    add_address(add) {
        this.add = add;
    }

//public method with few details
    getDetailsAccess(){ 
        //getdetails is abraction method
        return(` The details of this person are: ${this.firstname},
            ${this.surname}`) //id is abstracted //address is encapsulated
    }
    
    getAddress(){
        //encapsulation method
    return(`${this.getDetailsAccess()}, Lives at:  ${this.add}`)
}


}
