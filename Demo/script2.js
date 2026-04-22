//  function display(){
//         return `${this.empName} , ${this.salary}`
//     }


// // var emp1 =  {
// //     empName:'ahmed',
// //     age:30,
// //     salary:11,
// //     address:'123',
// //     // display:function(){
// //     //     return `${this.empName} , ${this.salary}`
// //     // }
// //     display:display
// // }

// // var emp2 =  {
// //     empName:'ali',
// //     age:25,
// //     salary:11,
// //     address:'123',
// //     //  display:function(){
// //     //     return `${this.empName} , ${this.salary}`
// //     // }
// //     display:display

// // }

// // var emp1 =  {
// //     empName:'ahmed',
// //     age:30,
// //     salary:11,
// //     address:'123',
// //     //  display:function(){
// //     //     return `${this.empName} , ${this.salary}`
// //     // }
// //     display:display

// // }

// //factory method
// // function employee(nm,age,salary,address){
// //     return {
// //         empName:nm,
// //         age:age,
// //         salary:salary,
// //         address:address,
// //         display:display
// //     }
// // }


// //constructor method

// function Employee(nm,age,salary){
//     var address
//     this.empName =nm
//     this.age = age
//     this.salary = salary
//     this.getterfn=function(){
//         return address
//     }
//     // this.display = function(){
//     //     return `${this.empName} , ${this.salary}`
//     // }
//     Employee.count++
//     this.toString=function(){}
//     function toString(){}
// }
// Employee.prototype.toString
// // function Person(nm,age){
// //     this.nm =nm
// //     this.age = age
// // }
// // Employee.prototype = Person.prototype
// Employee.prototype.display = function(){
//     return `${this.empName} , ${this.salary}`
// }

// Employee.count = 0

// var emp1 = new Employee('ali',20,11)
// var emp2 = new Employee('ali',20,11)
// var emp3 = new Employee('ali',20,11)

// Employee.prototype = Object.create({})

// // Employee.prototype 



// /***
//  * defineProperty
//  * descriptors
//  * 
//  * preventExtensions
//  * seal
//  * freeze
//  */





var salary = 1
var myprop = Symbol('display')
class Person {
    #id=1
    constructor(nm,age){
        this.name = nm
        this.age = age
    }

    toString(){
        return `this is ${this.name},${this.age}`
    }

    get ID(){
        return this.#id
    }
    set ID(val){
        this.#id=val
    }
}


class Employee extends Person {
    // let x = 1
    // name
    // salary
    #address
    
    constructor(nm="",age=0,sal=1,add="st"){
        super(nm,age)
        // this.name=nm
        this.salary = sal
        this.#address = add
        // this[Symbol('display')]=
        // this.displayfn = function(){}
        Employee.#counter++
        // this.#id = 2//error
        this.ID =2
    }

    // constructor(){}

    get Address(){
        return this.#address
    }
    set Address(val){
        this.#address = val
    }

    display(obj){
        // if(obj['myprop']){
        //     return obj['myprop'](this)
        // }
        // if(param==undefined)
        //     return `this is ${this.name},salary=${this.salary}`
        // else if(param=="")
        //     return this.name
    }

    toString(){
        return this.salary+super.toString()
    }

    static #counter = 0

    static fun(obj){
        // console.log(this)//Employee class
        // return this.#counter
    }
}

Employee.prototype.testfn= function(){
    // return this.#address
}
var emp = new Employee('ahmed',10,555,'123')
var emp2 = new Employee()
// console.log(emp.#address)//error

// console.log(Employee.#counter)
// var obj={
//     myprop:function(emp){
//         return emp.name
//     }
// }
// var obj2={
//     myprop:function(emp){
//         return emp.salary
//     }
// }


// function fun(x,y){
//     sum =x+y
// }
// fun(1,2)





// function myfun(x=1,y){
//     return x+y
// }

// console.log(myfun(undefined,5))











