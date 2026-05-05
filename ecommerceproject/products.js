let section = document.querySelector("section");

// store all products globally
let allProducts = [];

// fetch products
async function product() {
    let product_Details = await (await fetch("https://fakestoreapi.com/products")).json();

    allProducts = product_Details;

    product_Details.map(({ id, image, title, price, rating: { rate } }) => {
        section.innerHTML += `
        <div class="Product">
            <img src="${image}">
            <h3 class="title">Title : ${title}</h3>
            <h3>Price : ₹${price}</h3>
            <h3>Rating: ${rate}</h3>
            <button onclick="addToCart(${id})">Add Cart</button>
        </div>
        `;
    });
}

// call function
product();


// ✅ ADD TO CART FUNCTION
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // find product from list
    let product = allProducts.find(p => p.id === id);

    // check if already exists
    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;   // increase quantity
    } else {
        product.qty = 1;  // first time
        cart.push(product);
    }

    // save to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // redirect to cart page
    window.location.href = "./cart.html";
}