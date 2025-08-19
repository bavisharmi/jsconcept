/**
 * Features       |  var      |  let      |  const
 * Scope          | Function  | Block     |  Block
 * Reassignable   |  Yes      |  Yes      |    No
 * Redeclaration  |  Yes      |   No      |    No
 * Hoisting       |  Yes      | Yes(NI)   |  Yes(NI)
 * 
 * NI-->Not Initialised
 * For let and const-->Hoisting is allowed but 
 * uninitialized means it lead to temporal dead zone.
 * 
 */

//automatically-->used upto version ES-5
a=10;
b=20;
console.log(a);
console.log(b);

//var--->used upto version ES-5
var a1=35;
var a2=45;
console.log(a1);
console.log(a2);

//let-->used from version ES-6

let name1 ="max";
let age=22;
console.log(name1);
console.log(age);

//const-->used from version ES-6
const PI=3.14;
const API_KEY="jasdawdac@1342434$";
console.log(PI);
console.log(API_KEY);

/**
 * Most Frequently used variable in javascript is const
 */