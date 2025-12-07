let numbers = [17, 31, 77, 20, 63];

let userInput=document.getElementById("userInput");
function findIndexOfNumber(){
let st=parseInt(userInput.value);
let indexOfNumber=document.getElementById("indexOfNumber");
let op=numbers.findIndex(function(each){

if(each===st){
    return true;
}
else{

    return false;
}



})
indexOfNumber.textContent=op;


userInput.value="";

}