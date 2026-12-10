const products = [

{
name: “Rice”,
price: 75000,
category: “Food”,
image: “https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400”
},

{
name: “Cooking Oil”,
price: 12000,
category: “Food”,
image: “https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400”
},

{
name: “Smartphone”,
price: 180000,
category: “Electronics”,
image: “https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400”
},

{
name: “Headphones”,
price: 25000,
category: “Electronics”,
image: “https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400”
},

{
name: “Ladies Handbag”,
price: 18000,
category: “Fashion”,
image: “https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400”
},

{
name: “Sneakers”,
price: 35000,
category: “Fashion”,
image: “https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400”
},

{
name: “Wristwatch”,
price: 22000,
category: “Fashion”,
image: “https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400”
},

{
name: “Perfume”,
price: 15000,
category: “Beauty”,
image: “https://images.unsplash.com/photo-1541643600914-78b084683601?w=400”
}

];

let cart = [];

function displayProducts() {

const search = document.getElementById("search").value.toLowerCase();
const list = document.getElementById("product-list");
list.innerHTML = "";
products.forEach((product, index) => {
    if (
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
    ) {
        list.innerHTML += `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <div class="price">
                ₦${product.price.toLocaleString("en-NG")}
            </div>
            <button onclick="addToCart(${index})">
                ADD TO CART
            </button>
        </div>
        `;
    }
});

}

function addToCart(index) {

cart.push(products[index]);
updateCart();

}

function updateCart() {

const items = document.getElementById("cart-items");
const total = document.getElementById("total");
const count = document.getElementById("cart-count");
items.innerHTML = "";
let sum = 0;
cart.forEach((item, index) => {
    sum += item.price;
    items.innerHTML += `
    <div class="cart-item">
        ${item.name} - ₦${item.price.toLocaleString("en-NG")}
        <button onclick="removeItem(${index})">
            Remove
        </button>
    </div>
    `;
});
if (cart.length === 0) {
    items.innerHTML = "Your cart is empty.";
}
total.innerText = sum.toLocaleString("en-NG");
count.innerText = cart.length;

}

function removeItem(index) {

cart.splice(index, 1);
updateCart();

}

function placeOrder() {

if (cart.length === 0) {
    alert("Please add products to your cart first!");
    return;
}
let message = "Hello TeniolaSupermarket! I want to place an order:\n\n";
let total = 0;
cart.forEach(item => {
    message += item.name + " - ₦" +
    item.price.toLocaleString("en-NG") + "\n";
    total += item.price;
});
message += "\nTotal: ₦" + total.toLocaleString("en-NG");
message += "\n\nPlease confirm availability, delivery fee and payment details.";
message += "\nI understand that payment is required before delivery.";
let whatsapp = "https://wa.me/2349020235022?text=" +
encodeURIComponent(message);
window.open(whatsapp, "_blank");

}

displayProducts();
