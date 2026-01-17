// Get query parameters from the URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

// Find the product in the menu data
const menuItem = menuItemsData.find(
  (product) => product.id == parseInt(productId)
);
const productContainer = document.querySelector(".product-details-container");

// If the product exists, display its details
if (menuItem) {
  productContainer.innerHTML = `
        <div class="product-details-card">
            <div id="product-image">
                <img src="${
                  menuItem.image
                }" alt="product1" class="product-image"> 
            </div>
            <div class="product-details">
                <h1 id="product-name">${menuItem.title}</h1>
                <span class="rating star-color">
                    ${getRating(menuItem)}
                </span>
                <p id="product-description">${menuItem.description}</p>
                <p id="product-price">Price: Rs ${menuItem.price}</p>
                <div class="product-buttons">
                    <button class="add-to-cart" id ="addToCart">Add to Cart</button>
                    <button class="buy-now">Order It</button>
                </div>
            </div>   
        </div>`;
} else {
  productContainer.innerHTML = `<h2>Product not found!</h2>`;
}

// Function to generate star ratings
function getRating(menuItem) {
  let ratings = "";
  let fullStars = Math.floor(menuItem.rating);
  let hasHalfStar = menuItem.rating % 1 !== 0;

  // Add full stars
  for (let i = 0; i < fullStars; i++) {
    ratings += '<i class="fa-solid fa-star"></i>';
  }

  // Add half star if applicable
  if (hasHalfStar) {
    ratings += '<i class="fa-solid fa-star-half-alt"></i>';
  }

  // Add empty stars to make total 5
  let emptyStars = 5 - Math.ceil(menuItem.rating);
  for (let i = 0; i < emptyStars; i++) {
    ratings += '<i class="fa-regular fa-star"></i>';
  }

  ratings += ` (${menuItem.rating}/5)`;
  return ratings;
}

productContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartItem = cart.find((element) => element.id == productId);

    if (cartItem) {
      cartItem.Quantity += 1;
    } else {
      cart.push({
        id: productId,
        Quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Item Added to cart");
  }
});
