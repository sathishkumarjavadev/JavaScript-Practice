// let userdata = {
//     username: "sathish",
//     password: "sathish@123",
//     mail_id: "sathish@gmail.com"
// }
// console.log(userdata.username);
// console.log(userdata['username']);

// //------------

// let userdata2 = {
//     name: "sathish",
//     tech: "js",
//     'work exp': 4
// }
// console.log(userdata2['work exp']);

// //--------------

// let input = 'name';
// let userdata3 = {
//     name: "sathish",
//     tech: "js",
//     'work exp': 4
// }
// console.log(userdata3[input]);
// //--------------



//complex objects
let alien = {
    name : 'Navin',
    tech : 'js',
    laptop : {
        CPU : 'i7',
        ram : 4,
        brand : 'Asus'
    }
}
console.log(alien);
console.log(alien.laptop.brand);
console.log(alien.laptop.brand.length);// to print the length of the brand
console.log(alien?.laptop?.brand?.length);// first check and then prints

delete alien.tech; // to delete 
console.log(alien);


//iterating over the object using for loop
for(let key in alien)
{
    console.log(key, alien[key]);
}