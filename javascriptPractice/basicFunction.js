function add(a,b){

    return a+b;

}

function print(){
    console.log("Hi javascript");
}
const sum = add(5,6);
console.log(sum);
print();
console.log(add(10,1));

//Function expression: annonymous function
const multiply = function(x,y){

    return x*y;

}

const mul = multiply(5,6);
console.log(mul);

//Arrow function expression: annonymous function
 const divide = (t1,t2) => t1/t2;
 //    variable = parameters => operation 
const div = divide(20,2);
console.log(div);

//Function constructor 
 const subtract = new Function('a','b', 'return a-b')
 const sub = subtract(40,30);
 console.log(sub);

 //IIFE(Immediately invoked )

 (function(){
    console.log("funtion without declaration")
 })();


 