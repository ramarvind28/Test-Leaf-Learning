//call back function. Calls one function inside another function 

function browserlaunch(addition) //call is a parameter 
{
    console.log ("Chrome Browser")
    console.log(addition)
}

function addition()
{
    return(5+20)
}
browserlaunch(loadurl())