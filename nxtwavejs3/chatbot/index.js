let chatbotMsgList = ["Hi", "Hey", "Good Morning", "Good Evening", "How can I help you?", "Thank You"];
let input = document.getElementById("userInput");
let add = document.getElementById("sendMsgBtn");
let chatcontainer = document.getElementById("chatContainer");
add.onclick = function() {
    let val = input.value;
    let ab = document.createElement("div");
    ab.classList.add("msg-to-chatbot-container");
    chatcontainer.appendChild(ab);
    let sp = document.createElement("span");
    sp.textContent = val;
    sp.classList.add("msg-to-chatbot");
    ab.appendChild(sp);


    input.value = "";
    create();





}

function create() {
    let len = chatbotMsgList.length;
    let chat = chatbotMsgList[Math.ceil(Math.random() * len) - 1];
    let ab1 = document.createElement("div");
    ab1.classList.add("msg-from-chatbot-container");
    chatcontainer.appendChild(ab1);
    let sp = document.createElement("span");
    sp.classList.add("msg-from-chatbot");
    sp.textContent = chat;
    ab1.appendChild(sp);











}