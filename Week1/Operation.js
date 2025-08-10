/*Implicit coercion occurs when the JavaScript engine automatically converts data types to perform an operation or comparison.
 The loose equality operator (==) performs type coercion before comparing values. 
 If the operands are of different types, JavaScript attempts to convert them to a common type before checking for equality.*/
console.log('5'==5) //Loose Equaility  is ==. The first data type is converted in to number and result will be true
console.log(false==0)  //Loose Equaility is ==. The first data type is converted in to number and result will be true

console.log('5'===5) //Strict Equality is ===. Here there is no data type conversion. So the result is false
console.log(false===0)  //Strict  Equaility is ===. Here there is no data type conversion. So the result is false
