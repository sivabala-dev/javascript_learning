let str="madam";
let rev=str
 .split("")
 .reverse()
 .join("");
 console.log(rev);

 if(str===rev){
    console.log("palindrom");
 }
 else{
    console.log("not palindrom")
 }

 let name="siva";

 let reverse="";
 for(let i=name.length-1;i>=0;i--){
    reverse=reverse+name.charAt(i);
 }
 console.log(reverse);

 let arr=[1,2,3,4];
 let sum=0;
 for(let i=0;i>4;i++){
    sum=sum+arr[i];

 }
 console.log(sum);