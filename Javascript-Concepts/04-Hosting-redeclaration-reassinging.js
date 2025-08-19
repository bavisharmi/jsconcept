/**
 * Why use or Avoid var?
 * var is considered less safe than let or const due
 * to its function scope and re-declaration ability.
 * 
 */

//Redeclaration and Reassigning
 var data;//declaration
data="info1";//assigning
var data;//redeclaration
data="info2";//reassigning
console.log(data);

let a;//declaration
// let a;//redeclaration
a=12;//assigning
a=87;//reassigning
console.log(a);

const PI=3.14;
//const PI=3.14;

//Hoisting
console.log(name1);//undefined
var name1="Bavi";
console.log(name1)

 let name2="Sharmi";
 console.log(name2);

 const PI1=3.14;

 //Function scope and Block scope
 /**
  * Function scope:
  * Syntax:
  * function function_name(){
  *      statement;
  * }
  * function_name();-->function call
  * 
  * Block Scope:\
  * functio function_name(){
  *     if(condition){
  *         statement;--->block scope
  *     }
  * }
  * function_name();-->function call
  */
  
 //Hoisting with Function
 greet();
 function greet(){
    console.log("Hello");

 }

 //Hoisting with Function Expression
 // sayHello();-->put in this upper place we got uncaugth TypeError
 var sayHello =function(){
    console.log("Function Expression");
 }
 sayHello();


 //Real-Time Example for Hoisting
 function processData(){
    if(true){
        console.log(data);//undefined
        var data="Data Loaded";
        console.log(data);//Data Loaded
    }
 }
 processData();
 
//Redeclaration with Function Scope
function test(){
    var data1 = 25;
    var data1 = 35; //Allowed
    console.log(data1);//35
}
test();
let num1=10;
{
    let num1=20;
    console.log(num1);//20
}
console.log(num1);//10

//Reassingning in array using const
const arr=[1,2,3];
arr[0]=10;
console.log(arr);//10,2,3

//Reassigning properties in const Object
const obj={name:"Bavi",age:19};
obj.age=20;
console.log(obj);

//Reassinging in loops
let sum=0;
for(i=1;i<=5;i++){
    sum+=i;//reassinging sum in iteration
}
console.log(sum);//15