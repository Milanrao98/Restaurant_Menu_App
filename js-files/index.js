const cardsContainer = document.querySelector(".section-body-cards");

const menuItems = menuItemsData
  .filter((item) => item.isBestSeller)
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3);

if (menuItems.length > 0) {
  menuItems.forEach((item) => {
    cardsContainer.innerHTML += getMenuItem(item);
  });
}

function getMenuItem(menuItem) {
  const item = `<div class="card" data-id=${menuItem.id}>
                    <div class="card-image">
                        <img src=${menuItem.image} alt="Food Item">
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">${menuItem.title}</h3>
                        <p class="card-description">${menuItem.description}</p>
                        <div class="card-details">
                            <span class="menu-item-price">Price: Rs ${menuItem.price}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <button class="card-button">Add to Cart</button>
                    </div>
               </div> `;

  return item;
}

cardsContainer.addEventListener("click", (e) => {
  const menuCard = e.target.closest(".card");
  if (e.target.classList.contains("card-button")) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    let cartItem = cart.find((element) => element.id == menuCard.dataset.id);

    if (cartItem) {
      cartItem.Quantity += 1;
    } else {
      cart.push({
        id: menuCard.dataset.id,
        Quantity: 1,
      });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item Added to cart");
  } else if (menuCard) {
    const menuId = menuCard.dataset.id;
    window.open(`product.html?id=${menuId}`, "_blank");
  }
});
