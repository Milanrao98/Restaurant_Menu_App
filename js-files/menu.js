const menuButtons = document.querySelectorAll(".menu-search-categories button");
const menuContainer = document.querySelector(".menu-cards-container");

if (!localStorage.getItem("cart")) {
  localStorage.setItem("cart", JSON.stringify([]));
}

for (let i = 0; i < menuButtons.length; i++) {
  menuButtons[i].addEventListener("click", function () {
    for (let j = 0; j < menuButtons.length; j++) {
      menuButtons[j].classList.remove("Active");
    }
    menuButtons[i].classList.add("Active");
  });
}

menuItemsData.forEach((menuItem) => {
  if (menuItem.isBestSeller == true) {
    menuContainer.innerHTML += getMenuItem(menuItem);
  }
});

function getMenuItem(menuItem) {
  const item = `<div class="menu-card" data-id=${menuItem.id}>
                    <div class="menu-card-image">
                        <img src=${menuItem.image} alt="Food Item">
                    </div>
                    <div class="menu-card-body">
                        <h3 class="menu-card-title">${menuItem.title}</h3>
                        <p class="menu-card-description">${menuItem.description}</p>
                        <div class="menu-card-details">
                            <span class="menu-item-price">Price: Rs ${menuItem.price}</span>
                        </div>
                    </div>
                    <div class="menu-card-footer">
                        <button class="card-button">Add to Cart</button>
                    </div>
               </div> `;

  return item;
}

menuContainer.addEventListener("click", (e) => {
  const menuCard = e.target.closest(".menu-card");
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

const searchInput = document.getElementById("search-input");
const searchItemsContainer = document.querySelector(".menu-search-container");
const menuSection = document.querySelector(".menu-section-search");
const menuCategories = document.getElementById("category-container");

function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), delay);
  };
}

const handleSearch = debounce((e) => {
  const searchValue = e.target.value.trim().toLowerCase();
  const filterItems = [];
  searchItemsContainer.innerHTML = "";
  if (searchValue === "") {
    menuSection.classList.add("hidden");
    return;
  }

  productTokens.forEach((element) => {
    if (
      element.tokens?.some((token) =>
        searchValue.split(" ").includes(token.toLowerCase())
      )
    ) {
      filterItems.push(element.id);
    }
  });

  menuSection.classList.toggle("hidden", filterItems.length === 0);

  if (filterItems.length > 0) {
    menuItemsData.forEach((menuItem) => {
      if (filterItems.includes(menuItem.id)) {
        searchItemsContainer.innerHTML += getMenuItem(menuItem);
      }
    });
  }
}, 500);

menuCategories.addEventListener("click", (e) => {
  const element = e.target;
  const category = element.dataset.category;

  if (category) {
    const filterItems = menuItemsData.filter(
      (menuItem) => menuItem.category === category
    );

    menuSection.classList.toggle("hidden", filterItems.length === 0);

    searchItemsContainer.innerHTML = "";

    filterItems.forEach((menuItem) => {
      searchItemsContainer.innerHTML += getMenuItem(menuItem);
    });
  } else {
    menuSection.classList.toggle("hidden", true);
    searchItemsContainer.innerHTML = "";
  }
});

searchInput.addEventListener("input", handleSearch);
