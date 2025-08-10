
//String Reverse without using in built function
let fName='Ramadurai'
console.log(fName.length)
let reversed=""
for(let i=fName.length-1;i>=0;i--)
{
    reversed=reversed + fName[i]
}
console.log (reversed)


//Method 2 using Split Reverse and Join for First Name
let values="Ramadurai"
let reverseValues=values.split('').reverse().join('') // '' insdie the bracket for split will split the strings between every character. 
                                                       // and '' inside the bracket for join will remove the split
console.log(reverseValues) 


//Split Reverse and Join for First and Last Name
let fullName = "Ramadurai Vaidianathan"
let reverseNames=fullName.split('').reverse().join('')
console.log(reverseNames)

//Print last Name first and First Name Last
let fullNames = "Ramadurai Vaidianathan"
let reverseNamess=fullNames.split(' ').reverse().join(' ') //Use space inside '' to Split by space 
console.log(reverseNamess)

//Print last Name first and First Name Last using for loop without using reverse and join function
let fullN='Ramadurai Vaidianathan'
let spliting=fullN.split(' ')
console.log(`The length after split is ${spliting.length}`)
console.log(`The string after split (' ') is ${spliting}`)
let revers=""

for(let i=spliting.length-1;i>=0;i--)
{
    revers = revers + spliting[i] + " "
    
}
console.log(`The reversed string is ${revers}`)
