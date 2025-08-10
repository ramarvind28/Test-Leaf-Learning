/*type: This is a TypeScript keyword used to declare a type alias. A type alias creates a new name for an existing type or a
combination of types. It doesn't create a new type; it just gives a new name to an existing one.
statusCode: This is the name of your new type alias. You can now use statusCode as a type annotation in your code, just like you would use number or string. */
var code = 50;
var status1 = 'OK';
status1 = 25;
//Optional Parameter ?
function empdetails(empname, empid, empstatus) {
    console.log(empname + " " + empid + " " + empstatus);
}
empdetails("Ram", 27); //here i have not given boolean as this is optional
var value = {
    adminname: "Testleaf",
    adminId: 57,
    // cusId:78,
    cusname: 'Ram',
};
