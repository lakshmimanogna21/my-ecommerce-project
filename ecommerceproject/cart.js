let cart = JSON.parse(localStorage.getItem("cart")) || [];

let article = document.querySelector("article");

function displayCart() {
    article.innerHTML = "";

    cart.forEach((item, index) => {
        let total = item.price * item.qty;

        article.innerHTML += `
        <div class="Product">
            <h3>${item.title}</h3>
            <img src="${item.image}">
            <h3>Price: ₹${item.price}</h3>

            <button onclick="decrease(${index})">-</button>
            <span>${item.qty}</span>
            <button onclick="increase(${index})">+</button>

            <h3>Total: ₹${total}</h3>
        </div>
        `;
    });
}

function increase(index) {
    cart[index].qty++;
    updateCart();
}

function decrease(index) {
    if (cart[index].qty > 1) {
        cart[index].qty--;
        updateCart();
    }
}

function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

displayCart();