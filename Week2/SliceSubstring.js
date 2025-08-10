//Slice can handle both postive and negative value. 
//Substring can only handle postive value

let companyname='TestLeaf'


console.log (companyname.slice(-5,-1)) // Here it will start from last n-1 thats from -4,till -1
//f=0,a=-1,e=-2,L=-3,t=-4,s=-5,e=-6,t=-7

console.log (companyname.slice(0,5))// Here it will start from 0 till 4 
//T=0,e=1,s=2,t=3,L=4,e=5,a=6,f=7

console.log (companyname.slice(5))//Here it will start from 5 till end
//T=0,e=1,s=2,t=3,L=4,e=5,a=6,f=7

//Replace

let course='TestLeaf@123'
console.log(course.replace('123','456'))//replaces the string or character
console.log(course.replace('e','a'))//Also replace only will replace first occurennce of the char. Here when we replace e only first occurence will be replaced "TastLeaf@123"

//Replace all , You can replace all string, regex 
console.log(course.replaceAll('e','a'))//Also replace all occurennce of the char. Here when we replace e only first occurence will be replaced "TastLaaf@123"
console.log(course.replaceAll(/[a-z]/g, 'a')) /* This is regular expression or regex, this will replace all lower case value from a -z to a.
 /g: This is the global flag. It's crucial here because replaceAll() (and replace() with /g) needs this flag to ensure all occurrences of the pattern are replaced, 
not just the first one.*/
console.log(course.replaceAll(/[0-9]/g, 'a'))// This is regular expression or regex, this will replace all numbers from 0-9 to a.
console.log(course.replaceAll(/[a-z0-9A-Z]/g,'a'))// This is regular expression or regex, this will replace all upper case, lower case and numbers to a

console.log(course.includes('Leaf')) // This will return a boolean if the value is included in the entier string
console.log(course.includes('Leaf',4)) /*The includes() method starts looking for 'Leaf' starting from index 4 of the course string.
Starting from index 4, the substring is 'Leaf@123' */