let recipeObj = {
    title: "Tomato Pasta",
    imgSrc: "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/recipe-img.png",
    ingredients: ["Pasta", "Oil", "Onions", "Salt", "Tomato Pasta Sauce", "Cheese"]
};
let bg1=document.getElementById("bg1");
let bg2=document.getElementById("bg2");
let st=document.getElementById("st");
let sy=document.getElementById("sy");
let yu=document.getElementById("yu");
sy.textContent=recipeObj.title;
sy.classList.add("recipe-title");
bg2.appendChild(sy);
yu.src=recipeObj.imgSrc;

st.appendChild(yu);
bg2.appendChild(st);
let sp=document.getElementById("sp");
let ui=document.getElementById("ui");
function cre(each){
let li=document.createElement("li");
li.textContent=each;
ui.appendChild(li);

}


let op=recipeObj.ingredients;
for(let each of op){
cre(each);

}