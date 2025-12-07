let profileDetails = {
    imgSrc: "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/user-profile-img.png",
    name: "RAHUL ATTULURI",
    age: 25
};




let imgContainer=document.getElementById("imgContainer");
let profileContainer=document.getElementById("profileContainer");

let img=document.createElement("img");
img.src=profileDetails.imgSrc;
img.classList.add("imd");
imgContainer.appendChild(img);
let na=document.createElement("h1");
na.textContent=profileDetails.name;
na.classList.add("st");
profileContainer.appendChild(na);

let p=document.createElement("p");
p.textContent=profileDetails.age;
p.classList.add("s");
profileContainer.appendChild(p);