//Find duplicate values
let value=[23,56,32,45,56,78,89,40,78]
console.log ('The length of the array is: ' +value.length)
for (let i=0;i<value.length;i++){
    for (let j=i+1;j<value.length;j++){
        if (value[i]===value[j]){
            console.log(`Duplicate value is : ${value[j]}`)

        }


    }


}