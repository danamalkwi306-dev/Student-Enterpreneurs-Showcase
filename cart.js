var cartItems = JSON.parse(localStorage.getItem("cart")) || [];
var cartBox = document.getElementById("cart-items");
var totalBox = document.getElementById("cart-total");
var clearBtn = document.getElementById("clear-cart");

function showCart() {
  if (!cartBox || !totalBox) return;

  if (cartItems.length === 0) {
    cartBox.innerHTML = "No items in cart yet.";
    totalBox.innerHTML = "Total: $0";
    return;
  }

  var text = "";
  var total = 0;

  for (var i = 0; i < cartItems.length; i++) {
    var item = cartItems[i];
    var qty = item.qty || 1;
    var price=
  parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
    total += price * qty;
    text += item.name + " - $" + price + " (Qty: " + qty + ") "
      + "<button  class='remove-btn' type='button' onclick='removeFromCart(" + i + ")'>Remove</button><br>";
  }

  cartBox.innerHTML = text;
  totalBox.innerHTML = "Total: $" + total;
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cartItems));
  showCart();
}

if (clearBtn) {
  clearBtn.onclick = function () {
    cartItems = [];
    localStorage.setItem("cart", JSON.stringify(cartItems));
    showCart();
  };
}

showCart();