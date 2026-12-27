
function reverseNumber(num){

if(num>=0 && num<=9){

    return num;

}
let reverseNumber=0;

while(num!=0){

    reverseNumber = reverseNumber * 10 + (num%10);
    num = Math.floor(num/10); //To remove last number after decimil and repeate loop
}

return reverseNumber;
}
console.log(reverseNumber(123));