let searchInput = document.getElementById("searchInput");
let searchButton = document.getElementById("searchButton");
let productCards = document.querySelectorAll(".product-card");
let noResults = document.getElementById("noResults");

function searchProducts() {
    let searchValue = searchInput.value.trim().toLowerCase();
    let visibleProducts = 0;

    productCards.forEach(function(card) {
        let productName = card.querySelector("h3").textContent.toLowerCase();

        if (productName.includes(searchValue)) {
            card.style.display = "";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }
    });

    if (noResults) {
        noResults.hidden = visibleProducts !== 0;
    }
}

if (searchButton && searchInput) {
    searchButton.addEventListener("click", searchProducts);

    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchProducts();
        }
    });
}

let cartButtons = document.querySelectorAll(".add-to-cart");

cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let productCard = button.closest(".product-card");

        let product = {
            id: button.getAttribute("data-id").trim(),
            name: productCard.querySelector("h3").textContent.trim(),
            price: productCard.querySelector("p").textContent.trim(),
            image: productCard.querySelector("img").getAttribute("src"),
            qty: 1
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let existingProduct = cart.find(function(item) {
            return String(item.id) === product.id;
        });

        if (existingProduct) {
            existingProduct.qty = Number(existingProduct.qty || existingProduct.quantity || 1) + 1;
            delete existingProduct.quantity;
        } else {
            cart.push(product);
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        button.textContent = "Added!";
    });
});

let wishlistButtons = document.querySelectorAll(".add-to-wishlist");

wishlistButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let productCard = button.closest(".product-card");

        let product = {
            id: button.getAttribute("data-id").trim(),
            name: productCard.querySelector("h3").textContent.trim(),
            price: productCard.querySelector("p").textContent.trim(),
            image: productCard.querySelector("img").getAttribute("src")
        };

        let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
        let exists = wishlist.some(function(item) {
            return String(item.id) === product.id;
        });

        if (exists) {
            button.textContent = "Already Added!";
        } else {
            wishlist.push(product);
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
            button.textContent = "Added!";
        }
    });
});
