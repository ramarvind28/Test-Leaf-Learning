//for Let & const – you can not access the data before it is initialized in the code line (will throw reference error). 
// But for Var, you can access the data even before it is initialized and give ‘undefined’ output

var empStatus; // Declaration is hoisted and initialized to undefined
console.log(empStatus); // empStatus is undefined at this point
empStatus = true; // Assignment happens here
console.log(empStatus); // empStatus is now true

