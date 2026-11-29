// ===== CART PRICE START =====
// Adds up the selected size, pot and stand, and shows the total
const sizeInputs = document.querySelectorAll('input[name="size"]');
const potInputs = document.querySelectorAll('input[name="pot"]');
const standInput = document.getElementById("stand-option");
const cartTotal = document.getElementById("cart-total");
const cartSummary = document.getElementById("cart-summary");
const cartMessage = document.getElementById("cart-message");
const addToCartBtn = document.getElementById("add-to-cart-btn");

// Returns the checked radio button of a group
function getChecked(inputs) {
  return Array.from(inputs).find(function (input) {
    return input.checked;
  });
}

function updateCart() {
  const size = getChecked(sizeInputs);
  const pot = getChecked(potInputs);

  let total = Number(size.dataset.price) + Number(pot.dataset.price);
  let summary = size.value + " Monstera";

  if (pot.value !== "No pot") {
    summary += " + " + pot.value;
  }
  if (standInput.checked) {
    total += Number(standInput.dataset.price);
    summary += " + Bamboo stand";
  }

  cartTotal.textContent = total;
  cartSummary.textContent = summary;
  cartMessage.classList.add("hidden"); // hide the old message when options change
}

// Update the total whenever an option is changed
sizeInputs.forEach(function (input) { input.addEventListener("change", updateCart); });
potInputs.forEach(function (input) { input.addEventListener("change", updateCart); });
standInput.addEventListener("change", updateCart);

updateCart(); // show the starting total when the page loads
// ===== CART PRICE END =====


// ===== ADD TO CART BUTTON START =====
// Demo only: there is no real cart or payment, it just shows a message
addToCartBtn.addEventListener("click", function () {
  cartMessage.textContent = "Added to cart: " + cartSummary.textContent + " ($" + cartTotal.textContent + ")";
  cartMessage.classList.remove("hidden");
});
// ===== ADD TO CART BUTTON END =====


// ===== PLANT PARENT TIPS START =====
// Adds a new tip to the top of the list (it disappears when the page is refreshed)
const tipForm = document.getElementById("tip-form");
const tipsList = document.getElementById("tips-list");

tipForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("tip-name").value;
  const text = document.getElementById("tip-text").value;
  const photo = document.getElementById("tip-photo").files[0];

  // Build the new tip card
  const card = document.createElement("article");
  card.className = "bg-cream rounded-2xl p-5 shadow";

  // Add the photo only if the user chose one
  if (photo) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(photo);
    img.alt = "Photo shared by " + name;
    img.className = "w-full rounded-xl mb-3";
    card.appendChild(img);
  }

  const tipText = document.createElement("p");
  tipText.textContent = '"' + text + '"';
  card.appendChild(tipText);

  const author = document.createElement("p");
  author.className = "font-semibold text-leaf mt-2";
  author.textContent = name + ", plant parent";
  card.appendChild(author);

  tipsList.prepend(card); // put the newest tip first
  tipForm.reset();        // clear the form
});
// ===== PLANT PARENT TIPS END =====