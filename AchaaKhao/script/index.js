let bagItems = [];
onLoad();

function onLoad() {
  const bagItemStr = localStorage.getItem("bagItems");
  bagItems = bagItemStr ? JSON.parse(bagItemStr) : [];
  displayItemsOnHomePage();
  displayBagIcon();
}

function displayItemsOnHomePage() {
  const itemsContainerElement = document.querySelector(".product_list");
  if (!itemsContainerElement) return;

  let innerHTML = "";

  items.forEach((item) => {
    innerHTML += `
      <div class="container">
        <img class="product_logo" src="${item.item_image}" alt="Achaa Khao">

        <div class="Product_Name">
          <strong>${item.item_name}</strong>
        </div>

        <div class="Product_price">
          <span class="original_price">
            Rs. ${item.item_original_price}
          </span>
          <span class="Final_price">
            Rs. ${item.item_price}
          </span>
        </div>

        <div class="Cart">
          <button class="AddToCart" data-id="${item.id}">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });

  itemsContainerElement.innerHTML = innerHTML;

  // Attach click listeners AFTER buttons exist
  const buttons = document.querySelectorAll(".AddToCart");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const originalBg = btn.style.backgroundColor || "#f0f0f0"; // original button color
      const originalColor = btn.style.color || "#000"; // original text color
      const originalText = btn.innerText; // original text

      // Change to green and update text
      btn.style.backgroundColor = "green";
      btn.style.color = "white";
      btn.innerText = "Item Added!";

      const id = btn.getAttribute("data-id");
      addToCart(id); // Add item to cart

      // Revert after 1 second
      setTimeout(() => {
        btn.style.backgroundColor = originalBg;
        btn.style.color = originalColor;
        btn.innerText = originalText;
      }, 1000);
    });
  });
}

function addToCart(itemId) {
  bagItems.push(itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
  showToast("Product added to cart");
}

function displayBagIcon() {
  const bagItemCountElement = document.querySelector(".bag-items");
  if (!bagItemCountElement) return;

  if (bagItems.length > 0) {
    bagItemCountElement.style.visibility = "visible";
    bagItemCountElement.innerText = bagItems.length;
  } else {
    bagItemCountElement.style.visibility = "hidden";
  }
}

// TOAST NOTIFICATION
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.innerText = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1000);
}
