var wishItems = JSON.parse(localStorage.getItem("wishlist")) || [];
var wishBox = document.getElementById("wishlist-items");
var moveBtn = document.getElementById("move-to-cart");
var clearWishBtn = document.getElementById("clear-wishlist");

function showWishlist() {
    if (!wishBox) return;

    if (wishItems.length === 0) {
        wishBox.innerHTML = "No items in wishlist yet.";
        return;
    }

    var text = "";

    for (var i = 0; i < wishItems.length; i++) {
        var item = wishItems[i];

        text += item.name + " - $" + item.price + " " +
            "<button type='button' class='btn' onclick='removeWish(" + i + ")'>Remove</button><br>";
    }

    wishBox.innerHTML = text;
}

function removeWish(index) {
    wishItems.splice(index, 1);
    localStorage.setItem("wishlist", JSON.stringify(wishItems));
    showWishlist();
}

// Move Wishlist products to Cart
if (moveBtn) {
    moveBtn.onclick = function () {

        var cart = JSON.parse(localStorage.getItem("cart")) || [];

        for (var i = 0; i < wishItems.length; i++) {

            var item = wishItems[i];

            var existingProduct = cart.find(function(product) {
                return product.id === item.id;
            });

            if (existingProduct) {
                existingProduct.qty =
                    Number(existingProduct.qty || existingProduct.quantity || 1) + 1;

                delete existingProduct.quantity;

            } else {
                item.qty = 1;
                cart.push(item);
            }
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        wishItems = [];
        localStorage.setItem("wishlist", JSON.stringify(wishItems));

        showWishlist();
    };
}

// Clear Wishlist
if (clearWishBtn) {
    clearWishBtn.onclick = function () {
        wishItems = [];
        localStorage.setItem("wishlist", JSON.stringify(wishItems));
        showWishlist();
    };
}

showWishlist();