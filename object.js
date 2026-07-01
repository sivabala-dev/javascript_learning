function sample(){

    const person={//object 
        name:"siva",
        age:24
    };
    person.age=34;
    console.log(person);
    console.log(person.age);//dot notation
    console.log(person["name"]);//bracket notation
    person.job="developer";
    console.log(person);//new value add 

}
sample();