let msg = document.getElementById("msg");
let saveBtn = document.getElementById("saveBtn");
let clearBtn = document.getElementById("clearBtn");
let key = "userInput";
saveBtn.onclick = function() {
    let mes = msg.value;
    localStorage.setItem(key, mes);
}
clearBtn.onclick = function() {
    msg.value = "";
    localStorage.removeItem(key);
}
let gets = localStorage.getItem(key);
if (msg.value !== null) {
    msg.value = gets;
} else {
    msg.value = "";
}