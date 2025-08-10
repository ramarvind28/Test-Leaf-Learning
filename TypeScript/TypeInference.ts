//Declare variables.Note Const cannot be use as this cannot be reassigned
let empName :string
empName="Ram"

let age :number
age=35

let empName1='Ram'
const empName2="Arvind"
/* TypeScript, when you declare a variable using const and assign it a literal value (like a string, number, or boolean literal) at the time of declaration,
 TypeScript infers a literal type for that variable, not just the primitive type.
 
 Here's the explanation:

let empName1 = 'Ram';
let: This keyword indicates that empName1 is a variable whose value can be reassigned later.

Type Inference: TypeScript sees that you're assigning the string literal 'Ram'. 
Because empName1 is declared with let, TypeScript infers its type to be the broader primitive type: string.
Meaning: empName1 can later be assigned any other string value (e.g., empName1 = 'John';).

const empName2 = "Arvind";
const: This keyword indicates that empName2 is a constant. Its value cannot be reassigned after its initial declaration.
Type Inference (Literal Type): Because empName2 is declared with const and is assigned the specific string literal "Arvind" at declaration, 
TypeScript infers its type to be that exact string literal value itself, not just string.
Meaning: empName2 will always hold the value "Arvind". TypeScript knows this and narrows its type down to the most specific possible type, which is the literal value "Ram".
 */

function add (a :number,b: number):number{  //a is number, b is number and last :number after ) is return type which is also number
    return a+b 
}
console.log(add(4,6))
function data (empNumbers :number,empNames: string):string{  
/* empNumbers is a number, empNames is String and last :string after ) is return type which is string. If at least one of the operands is a string, 
it performs string concatenation. It will convert the non-string operand(s) to strings and then join them together.
"hello" + "world" results in "helloworld" (string)
10 + "apples" results in "10apples" (string)
"apples" + 10 results in "apples10" (string) */

return empNumbers+ " " +empNames
}
console.log(data(4,"RamVaithy"))