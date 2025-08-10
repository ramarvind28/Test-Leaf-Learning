
/*
Var -- Reassign ✅
      -- Re declare ✅

Let  -- Reassign ✅
      -- Re declare ❌

Const  -- Reassign ❌
      -- Re declare ❌
*/

//Reassignment where the same variable name is used again it will change the declaration and assignment during execution. 
// Var can be used for both redeclare it and reassign it

//Redeclare Example:
var comname='Ram'
console.log('Type is '+typeof comname + ' '+ 'and the value is ' +comname)
var comname=true
console.log('Type is '+typeof comname + ' '+ 'and the value is ' +comname)

//Reassignment Example:
var compname=false
compname=true
console.log('Type is '+typeof compname + ' '+ 'and the value is ' +compname) 

//let will allow to reassign  but not redeclaration. And error SyntaxError: Identifier 'comname' has already been declared
/*Redeclare
let companyname='Ram'
console.log('Type is '+typeof companyname + ' '+ 'and the value is ' +companyname)
let companyname=true
console.log('Type is '+typeof companyname + ' '+ 'and the value is ' +companyname) */

//Reassignment Example:
let comnames='Ram'
comnames=true
console.log('Type is '+typeof comnames + ' '+ 'and the value is ' +comnames)

//const will not allow both redeclaration and reassignment. And error TypeError: Assignment to constant variable will be displayed
const pi=3.14
pi=true
console.log(pi)

