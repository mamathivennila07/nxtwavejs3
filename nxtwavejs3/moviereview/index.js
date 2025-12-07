let titleInput=document.getElementById("titleInput");
let reviewTextarea=document.getElementById("reviewTextarea");
let addBtn=document.getElementById("addBtn");
let reviewsContainer=document.getElementById("reviewsContainer");
addBtn.onclick=function(){
         let st=titleInput.value;
         let op=reviewTextarea.value;
         let h1=document.createElement("h1");
         h1.textContent=st;
         reviewsContainer.appendChild(h1);
         let p=document.createElement("p");
         p.textContent=op;

             reviewsContainer.appendChild(p);
             titleInput.value="";
             reviewTextarea.value=""


}