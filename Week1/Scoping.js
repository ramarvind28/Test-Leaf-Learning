//var->Global and functional scope
//Let & const->Block level scoping ->{}


const browserVersion='Chrome' //Global variable declaration
getBrowserVersion(); //hoisting Function
function getBrowserVersion()
{
    var browserVersion = "Firefox"; //Function variable declaration
    if(browserVersion==="Firefox")
    {
        let browserVersion='Safari' //block variable declaration
        console.log("Blocking Scoping Let: " + browserVersion) //printing block variable 
    }
    console.log("Function Scoping Var: " + browserVersion) //printing functional variable 
}
console.log("Global Scoping const: " + browserVersion) //printing constant variable 




