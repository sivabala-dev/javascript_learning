//with out distructing 

// const employee=[
//     {
//         name:'rahul',
//         age:30,
//         department:'IT'
//     },{
//         name:'siva',
//         age:25,
//         department:'HR'
//     }
// ];
// const names=employee.map(emp=>emp.name);
// console.log(names);
// console.log(employee[0].name);
// console.log(employee[1].name);

// const name = user.name;
// const age = user.age;

// console.log(name, age);


//with distructing
const employee=[{
    name:'rahul',
    age:30,
    department:'IT'
}];
const{name,age,department}=employee[0];
console.log(name,age,department);

// Variable name = object key name same irukanum
// 👉 Left side {} → variable names
// 👉 Right side → object

// 👉 JS automatically match pannum


// const { name: userName } = user;

// console.log(userName);



// real react use

// const user = {
//   name: "Siva",
//   age: 22
// };

// function printUser({ name }) {
//   console.log(name);
// }

// printUser(user);






//destructuring =

// object la irundhu value eduka shortcut

// Destructuring is a JavaScript feature used to extract values from objects or arrays into variables.