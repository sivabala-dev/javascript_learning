function sample(){
//map
    let num=[1,2,3,4,5];
    const result=num.map(num=>num*2);
    console.log(result);
    //filter return state condition 
    
    //find
    const res=num.find((num)=>num>3);
    console.log(res);
    num.slice(0,2);
    console.log(num);
    console.log(num);
    num.splice(0,1);
    console.log(num);
    
    
    
}
sample();