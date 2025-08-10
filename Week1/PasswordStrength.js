/*// 1. Import the 'readline' module
const readline = require('readline');

// 2. Create an interface for input/output
const rl = readline.createInterface({
  input: process.stdin,  // Standard input (keyboard)
  output: process.stdout // Standard output (terminal)
});

// 3. Use the .question() method to prompt the user
rl.question('Enter an Password to check Strength ? ', (password) => {
     // The 'name' variable holds the user's input
*/


    let password='Ramadurai1'
    let hasNumber=false
    let isLongEnough=password.length >=8


   for (i=0;i<password.length;i++)
        {   
        const char=password[i]
        
        if(char===char.toUpperCase() && char!=char.toLowerCase())
        {
            hasUppercase=true;
        }
        
        if(char>'0' && char<='9') 
        {
            hasNumber=true
            
        }
       
    }
     if (isLongEnough && hasUppercase && hasNumber) {
        console.log("Strong");
    } else if (isLongEnough && hasUppercase && !hasNumber) {
        console.log("Medium");
    } else {
        console.log("Weak");
    }

    


  /*  if (password.length<8)
    {
        console.log("WEEK")

    }
    else if(password)
    {

    }



    switch(true)
    {
        case(password.length<8):
        console.log("WEEK")
        
        case(password.length>=8 && ):
        console.log("WEEK")

    }


  }); */