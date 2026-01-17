const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.querySelector(".menu-cards-container");
const placeOrder = document.getElementById("placeOrder");


if (cartItems.length === 0) {
  cartContainer.innerHTML = `<h3>Your cart is empty</h3>`;
} else {
    debugger;
  menuItemsData.forEach((menuItem) => {
    const item = cartItems.find((i) => i.id == menuItem.id);
    if (item) {
      cartContainer.innerHTML += getMenuItem(menuItem, item.Quantity);
    }
  });
}


function getMenuItem(menuItem, Quantity) {
  return `<div class="menu-card" data-id="${menuItem.id}">
              <div class="menu-card-image">
                  <img src="${menuItem.image}" alt="Food Item">
              </div>
              <div class="menu-card-body">
                  <h3 class="menu-card-title">${menuItem.title}</h3>
                  <p class="menu-card-description">${menuItem.description}</p>
                  <div class="menu-card-details">
                      <h4 class="menu-item-Quantity">Quantity: ${Quantity}</h4>
                      <span class="menu-item-price">Price: Rs ${menuItem.price}</span>
                  </div>
              </div>
              <div class="menu-card-footer">
                  <button class="card-button">Remove From Cart</button>
              </div>
          </div>`;
}


cartContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("card-button")) {
    const menuCard = e.target.closest(".menu-card");
    const itemId = menuCard.dataset.id;
    const item = cartItems.find((i) => i.id == itemId);
    const quantityElement = menuCard.querySelector(".menu-item-Quantity");

    if (item) {
      if (item.Quantity > 1) {
        item.Quantity -= 1;
        quantityElement.textContent = `Quantity: ${item.Quantity}`;
      } else {
        cartContainer.removeChild(menuCard);
        cartItems.splice(cartItems.indexOf(item), 1);
      }
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }

  if (cartItems.length === 0) {
    cartContainer.innerHTML = `<h3>Your cart is empty</h3>`;
    placeOrder.classList.add("disabled");
  } else {
    placeOrder.classList.remove("disabled");
  }
});

placeOrder.addEventListener("click", () => {
  if (cartItems.length > 0) {
    localStorage.removeItem("cart");

    let orders = [];
    if (localStorage.getItem("orders")) {
      orders = JSON.parse(localStorage.getItem("orders"));
    } else {
      orders = [];
    }

    let obj = {
      date : new Date(),
      items : cartItems
    }

    orders.push(obj);
    localStorage.setItem("orders", JSON.stringify(orders));
    window.location.assign('orders.html');
  }

});
