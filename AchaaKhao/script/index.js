let bagItems = [];

onLoad();

function onLoad() {
  let bagItemStr = localStorage.getItem("bagItems");
  bagItems = bagItemStr ? JSON.parse(bagItemStr) : [];
  displayItemsOnHomePage();
  displayBagIcon();
}

function displayItemsOnHomePage() {
  let itemsContainerElement = document.querySelector(".product_list");
  if (!itemsContainerElement) {
    return;
  }
  let innerHTML = "";
  items.forEach((item) => {
    innerHTML += `<div class="container">
                <img class="product_logo" src="${item.item_image}" alt="Achaa Khao">
                <div class="Product_Name">
                    <strong>${item.item_name}</strong>

                </div>
                <div class="Product_price">
                    <span class="original_price">Rs. ${item.item_original_price} </span>
                    <span class="Final_price ">Rs. ${item.item_price}</span>

                </div>
                <div class="Cart">
                    <button class="AddToCart" onclick="addToCart(${item.id})">Add to Cart</button>

                </div>
            </div>`;
  });
  itemsContainerElement.innerHTML = innerHTML;
}

function addToCart(itemId) {
  bagItems.push(itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
}

function displayBagIcon() {
  let bagItemCountElement = document.querySelector(".bag-items");
  if (!bagItemCountElement) {
    return;
  }
  if (bagItems.length > 0) {
    bagItemCountElement.style.visibility = "visible";
    bagItemCountElement.innerText = bagItems.length;
  } else {
    bagItemCountElement.style.visibility = "hidden";
  }
}
