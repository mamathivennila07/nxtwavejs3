let arr = [1, 7, 3, 1, 0, 20, 77];

let startIndexInput=document.getElementById("startIndexInput");
let deleteCountInput=document.getElementById("deleteCountInput");
let itemToAddInput=document.getElementById("itemToAddInput");
let spliceBtn=document.getElementById("spliceBtn");
let updatedArray=document.getElementById("updatedArray");
function converts(){
    let sr=JSON.stringify(arr);
    updatedArray.textContent=sr;

}
converts();
spliceBtn.onclick=function(){
                 
let st=parseInt(startIndexInput.value);
let sp=parseInt(deleteCountInput.value);
let si=(itemToAddInput.value);
if(startIndexInput.value===""){

alert("please enter a start index");



}
else if(deleteCountInput.value===""){
deleteCountInput.value=0;
}
else if(itemToAddInput.value===""){
arr.splice(st,sp);

}
else{
    arr.splice(st,sp,si);
}

startIndexInput.value="";
deleteCountInput.value="";
itemToAddInput.value="";
converts();





}