// 1. Import the 'readline' module
const readline = require('readline');

// 2. Create an interface for input/output
const rl = readline.createInterface({
  input: process.stdin,  // Standard input (keyboard)
  output: process.stdout // Standard output (terminal)
});

// 3. Use the .question() method to prompt the user
rl.question('Enter an String Input ? ', (myname) => {
  // The 'name' variable holds the user's input
  

  switch (true)
  {
    case myname.length >=5 && myname.charAt(0)!='J' && myname.charAt(0)!='j' :
        console.log (`${myname} length is > = 5, hence the upper case is ${myname.toUpperCase()}`)
        break;
    case myname.length <5 && myname.charAt(0)!='J' && myname.charAt(0)!='j':
        console.log (`${myname} length is < 5, hence the lower case is ${myname.toLowerCase()}`)
        break;
   
        case myname.startsWith('J') || myname.startsWith('j') :
        console.log (`${myname} starts with ${myname.charAt(0)}` )
        break;

  }
  
  // 4. Close the interface when done (important!)
  rl.close();
});

