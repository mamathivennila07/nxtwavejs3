let groceryList = ["Apples", "Boost Drink", "Butterscotch Ice Cream", "Tomato Ketchup", "Dairy Milk Chocolates", "Pasta"];
let bg = document.getElementById("groceryListContainer");
bg.classList.add("qw");
let h1 = document.createElement("h1");
h1.textContent = "GroceryList";
h1.classList.add("h1");
bg.appendChild(h1);
let div = document.createElement("div");
div.classList.add("con")
bg.appendChild(div);
let un = document.createElement("ul");
div.appendChild(un);
for (let each of groceryList) {
    let li = document.createElement("li");
    li.textContent = each;
    un.appendChild(li);
}