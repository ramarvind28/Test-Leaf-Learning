/*type: This is a TypeScript keyword used to declare a type alias. A type alias creates a new name for an existing type or a 
combination of types. It doesn't create a new type; it just gives a new name to an existing one.
statusCode: This is the name of your new type alias. You can now use statusCode as a type annotation in your code, just like you would use number or string. */

type statusCode=number /*Okay, if you define type statusCode = number, it's a simpler type alias. Here's what type statusCode = number means:
                                type: This is the TypeScript keyword to create a type alias.statusCode: This is the new name you're giving to the type.
                                =: Assigns the definition.number: This is the existing primitive TypeScript type for numbers. */
let code: statusCode=50 

//Union
type apiStatusCode=string|number //It can contain either string or number
let status1:apiStatusCode='OK'
status1=25

//Optional Parameter ?
function empdetails(empname: string, empid:number,empstatus?:boolean){   // ? means that parameter is optional and that should be only given at last. you cannot give it in middle or first

    console.log(empname+ " "+empid+" "+empstatus)
}
empdetails("Ram",27) //here i have not given boolean as this is optional

//intersection 
type admin={
adminname:string
adminId:number
}


type customer={
    cusname:string
    cusId?:number
}


type db=admin&customer
let value:db={
   adminname:"Testleaf",
    adminId:57,
   // cusId:78,
    cusname:'Ram',
}

