let bg = document.getElementById("bg");
let h1 = document.createElement("h1");
h1.textContent = "Add To Cart";
h1.classList.add("center")
bg.appendChild(h1);
let ch = document.createElement("input");
ch.type = "text";
ch.id = "my";
bg.appendChild(ch);
let but = document.createElement("button");
but.textContent = "Add"
but.classList.add("btn", "btn-primary", "m-3");
bg.appendChild(but);
let p1 = document.createElement("p");
p1.textContent = "MY Cart Items";
p1.classList.add("cs");
bg.appendChild(p1);
but.onclick = function() {
    let val = document.createElement("p");
    val.textContent = ch.value;
    val.classList.add("bs");
    bg.appendChild(val);
    ch.value = "";

}

