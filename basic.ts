function user(name : string) : string{
    return `Hello${name}`
}
console.log(user ("aryan"))
console.log(user(45)) //Argument of type 'number' is not assignable to parameter of type 'string'.