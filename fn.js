// Normal Function
function greet(){
    console.log("siva");
}
greet();


//with parameter
function name(age){
   console.log("my age is"+age)

}
name(45);//argument

// return function

function add(a,b){
    return a+b
}
console.log(add(1,2));



//arrow function

const added = (a,b) => a+b;
console.log(added(3,4));

const naming =()=>"Siva";
console.log(naming());