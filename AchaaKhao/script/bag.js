//const CONVENIENCE_FEES = 99;
let bagItemObjects;
onLoad();

function onLoad() {
  loadBagItemObjects();
  displayBagItems();
  displayBagSummary();
}

function displayBagSummary() {
  let bagSummaryElement = document.querySelector(".bag-summary");
  let totalItem = bagItemObjects.length;
  let totalMRP = 0;
  let totalDiscount = 0;

  bagItemObjects.forEach((bagItem) => {
    totalMRP += bagItem.item_original_price;
    totalDiscount += bagItem.item_original_price - bagItem.item_price;
  });

  // let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;
  let finalPayment = totalMRP - totalDiscount;

  bagSummaryElement.innerHTML = `
    <div class="bag-details-container">
    <div class="price-header">PRICE DETAILS (${totalItem} Items) </div>
    <div class="price-item">
      <span class="price-item-tag">Total MRP</span>
      <span class="price-item-value">₹${totalMRP}</span>
    </div>
    <div class="price-item">
      <span class="price-item-tag">Discount on MRP</span>
      <span class="price-item-value priceDetail-base-discount">-₹${totalDiscount}</span>
    </div>
    
    <hr>
    <div class="price-footer">
      <span class="price-item-tag">Total Amount</span>
      <span class="price-item-value">₹${finalPayment}</span>
    </div>
  </div>
  <div class="Address">
    <div class="address_details"> Address
    </div>
<textarea id="addressInput" class="address_text" placeholder="Enter Address..."></textarea>
  </div>
  <button class="btn-place-order">
    <div class="css-xjhrni" onclick="placeOrder()">PLACE ORDER</div>
  </button>
  `;
}

function loadBagItemObjects() {
  console.log(bagItems);
  bagItemObjects = bagItems.map((itemId) => {
    for (let i = 0; i < items.length; i++) {
      if (itemId == items[i].id) {
        return items[i];
      }
    }
  });
  console.log(bagItemObjects);
}

function displayBagItems() {
  let containerElement = document.querySelector(".bag-items-container");
  let innerHTML = "";
  bagItemObjects.forEach((bagItem) => {
    innerHTML += generateItemHTML(bagItem);
  });
  containerElement.innerHTML = innerHTML;
}

function removeFromBag(itemId) {
  bagItems = bagItems.filter((bagItemId) => bagItemId != itemId);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  loadBagItemObjects();
  displayBagIcon();
  displayBagItems();
  displayBagSummary();
}

function generateItemHTML(item) {
  return `<div class="bag-item-container">
    <div class="item-left-part">
      <img class="bag-item-img" src="../${item.item_image}">
    </div>
    <div class="item-right-part">
      <div class="item-name">${item.item_name}</div>
      <div class="price-container">
        <span class="current-price">Rs ${item.item_price}</span>
        <span class="original-price">Rs ${item.item_original_price}</span>
      </div>
      
      <div class="delivery-details">
        Delivery in next
        <span class="delivery-details-days">14 days</span>
      </div>
    </div>

    <div class="remove-from-cart" onclick="removeFromBag(${item.id})">X</div>
  </div>`;
}

function placeOrder() {
  const phoneNumber = "917254060683";

  if (!bagItemObjects.length) {
    alert("Your bag is empty");
    return;
  }

  const address = document.getElementById("addressInput").value.trim();

  if (!address) {
    alert("Please enter delivery address");
    return;
  }

  let message = "🛒 *New Order Request*\n\n*Items:*\n";

  let totalMRP = 0;
  let totalDiscount = 0;

  bagItemObjects.forEach((item, index) => {
    message += `${index + 1}. ${item.item_name}\n`;
    message += `   Price: ₹${item.item_price}\n\n`;

    totalMRP += item.item_original_price;
    totalDiscount += item.item_original_price - item.item_price;
  });

  const finalAmount = totalMRP - totalDiscount;

  message += `*Price Details*\n`;
  message += `Total MRP: ₹${totalMRP}\n`;
  message += `Discount: -₹${totalDiscount}\n`;
  message += `*Total Amount: ₹${finalAmount}*\n\n`;

  message += `*Delivery Address:*\n${address}\n\n`;
  message += `Please confirm this order ✅`;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  window.open(whatsappURL, "_blank");
}
