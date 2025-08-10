const browserVersion='Chrome' //Global variable declaration
getBrowserVersion(); //hoisting Function
function getBrowserVersion()
{
    if(browserVersion==="Chrome")
        
    {
        var browserVersion = " Duplicate Chrome"; 
        //The var declaration inside the if block has function scope. 
        // Due to hoisting, its declaration (var browserVersion;) is moved to the top of the getBrowserVersion function's scope before any code execution. 
        // This means that by the time the if condition browserVersion === "Chrome" is evaluated, 
        // a local browserVersion variable already exists within the function's scope, 
        // but it's currently initialized to undefined. Thus, undefined === "Chrome" evaluates to false, and the if block is skipped entirely.
      
        // let browserVersion = " Duplicate Chrome"; 

      // With let (Program 1): The let declaration inside the if block has block scope and also creates a Temporal Dead Zone (TDZ).
      //  This means the let browserVersion is not yet initialized or accessible when the if condition is being evaluated. 
      // Therefore, the browserVersion in if (browserVersion === "Chrome") refers to the global const browserVersion, which is "Chrome", making the condition true.
        console.log(browserVersion)

    }
    console.log(browserVersion)
}
console.log(browserVersion)


//This will end up with undefined and Chrome as answer as 