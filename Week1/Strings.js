let names='Ramadurai@20' 
console.log ("Number of Characters in name " + names + " is " +names.length) //Finding length of the string

console.log (names.charAt(5))//Return the character at specified index
console.log (names.indexOf('a')) //Returns the position of the first occurrence of a substring.
console.log(names.lastIndexOf('a'))//Returns the last occurrence of a substring in the string.

let price ='Rs.1000'
console.log("This price of product's is " +(price))
console.log(`This price of product's is ${price}`)//${} is a template literal and that can be used in place of + symbol. Note that template literal can be used with back tick `

let firstName='Ramadurai'
let lastName='Vaidianathan'
console.log (firstName.concat(lastName)) //concat method is used to concat 2 stringswrig

console.log(`Printing the index starting from 2 and prints ending index -1 which is:  ${firstName.substring(2,7)}`) // The substring includes the characters up to, but not including, the character indicated by end. Here it will string from index(2) till index(7-1) 
// which is index(6)
console.log(`Printing the index starting from 2 and prints till last which is:  ${firstName.substring(2)}`)// The substring includes the characters up to, but not including, the character indicated by end. Here it will string from index(2) till index(7-1) 
// which is index(6)// If end is omitted, the characters from start through the end of the original string are

