//Function Declaration: A Standard way to define a function
function add(a,b)
{
    console.log(a+b)
}

add(4,5)

//second Type of declaration
function minus(a,b)
{
    return a-b
}
console.log (minus(5000,2000))

//Function Expression
let funcExp=function(EmpName){
    console.log(EmpName)

}
funcExp('Ramadurai')
funcExp(500)

//Function Expression with Return
let exp=function(EmpName){
    return(EmpName)

}
console.log(exp('Ram'))

//Anonymous Function using Arrow. Arrow is advanced way of function
setTimeout(() => {
    console.log("Test Leaf")
}, 5000);


