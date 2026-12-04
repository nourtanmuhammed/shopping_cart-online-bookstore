let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cartItems");
let emptyCart = document.getElementById("emptyCart");
let cartContent = document.querySelector(".content");
let cartTotal = document.querySelector(".total");
let steps = document.querySelector(".steps");

function showCart() {

    cartItems.innerHTML = "";
    let sum = 0;

    if (cart.length == 0) {

        emptyCart.style.display = "block";
        cartContent.style.display = "none";
        cartTotal.style.display = "none";
        steps.style.display = "none";

    } else {

        emptyCart.style.display = "none";
        cartContent.style.display = "flex";
        cartTotal.style.display = "block";
        steps.style.display = "flex";
    }

    for (let i = 0; i < cart.length; i++) {

        let book = cart[i];
        let price = book.price * book.quantity;

        sum += price;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${book.image}" alt="Book">

                <div class="book-info">
                    <h3>${book.title}</h3>
                    <p>${book.author}</p>
                </div>

                <div class="quantity">

                    <button onclick="minus(${i})">
                        <i class="fa-solid fa-minus"></i>
                    </button>

                    <span>${book.quantity}</span>

                    <button onclick="plus(${i})">
                        <i class="fa-solid fa-plus"></i>
                    </button>

                </div>

                <span class="price">${price} EGP</span>

                <button class="remove" onclick="removeBook(${i})">
                    <i class="fa-solid fa-xmark"></i>
                </button>

            </div>
        `;
    }

    document.getElementById("subtotal").textContent = sum + " EGP";
    document.getElementById("total").textContent = sum + " EGP";
}


function plus(i) {

    if (cart[i].quantity < cart[i].stock) {
        cart[i].quantity++;
        saveCart();
    }
}


function minus(i) {

    if (cart[i].quantity > 1) {
        cart[i].quantity--;
        saveCart();
    }
}


function removeBook(i) {

    cart.splice(i, 1);
    saveCart();
}


function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
}

showCart();