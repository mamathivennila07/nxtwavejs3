let bg = document.getElementById("clickCounterContainer");
let sp = document.getElementById("counterValue");
let clickCounter = localStorage.getItem("clickCounter");
if (clickCounter === null) {
    sp.textContent = 0;
} else {
    sp.textContent = clickCounter;
}

function incrementBtns() {
    let con = sp.textContent;
    let add = parseInt(con) + 1;
    localStorage.setItem("clickCounter", add);
    sp.classList.add("spt");
    sp.textContent = add;

}
localStorage.clear();