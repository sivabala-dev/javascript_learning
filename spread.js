// object copy using spread operator
const user={name:'siva'};
const newUser={...user};
console.log(user);
//updated speard operatoer

const updated={...user,name:'siva raj'};
console.log(updated);
// add new key value pair
const created={...user,age:25};
console.log(created);

// array using spread operator
const num=[1,2,3];
const newNum=[...num,4];
console.log(newNum);


//setForm({ ...form, name: e.target.value });
// form update panna use panalam spread operator
//old data irukkum new data add aagum


// ... =

// old data spread pannum + new value override pannum


// Spread operator is used to copy and update objects or arrays without mutating the original data.