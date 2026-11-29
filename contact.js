// ===== LIVE CHAT START =====
// Demo only: the Specialist's replies are written in advance (no real person or server)
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

// To add a new answer, copy one line: words to look for, then the reply
const chatReplies = [
  { words: ["water", "dry", "thirsty"],  reply: "Water when the top 2 inches of soil feel dry, and let extra water drain out. Most plants prefer a little too dry over too wet." },
  { words: ["yellow", "brown", "droop"], reply: "Yellow leaves usually mean too much water. Check the soil, make sure the pot drains, and let it dry a bit before the next watering." },
  { words: ["light", "sun", "dark"],     reply: "Most houseplants love bright, indirect light near a window. For darker rooms, try a snake plant, pothos or ZZ plant." },
  { words: ["cat", "dog", "pet"],        reply: "Good question! Monstera is toxic to pets. Safe choices include spider plant, parlor palm and money tree." },
  { words: ["repot", "pot", "root"],     reply: "Repot in spring when roots come out of the drainage hole. Pick a pot only 1 to 2 inches wider." },
  { words: ["bug", "pest", "insect"],    reply: "Wipe the leaves with a damp cloth and spray mild soapy water. Repeat every week until the bugs are gone." }
];

// Adds one message bubble to the chat box
function addChatMessage(text, fromUser) {
  const bubble = document.createElement("p");
  bubble.textContent = text;
  bubble.className = fromUser
    ? "max-w-[80%] ml-auto bg-leaf text-cream rounded-2xl rounded-tr-none px-4 py-2 shadow-sm"
    : "max-w-[80%] bg-white rounded-2xl rounded-tl-none px-4 py-2 shadow-sm";
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight; // scroll the chat box to the newest message
}

// Finds a reply that matches a word in the user's message
function getReply(message) {
  const text = message.toLowerCase();
  const found = chatReplies.find(function (item) {
    return item.words.some(function (word) { return text.includes(word); });
  });
  return found ? found.reply : "Thanks for your question! Could you tell me a little more about your plant, like its name and where it sits at home?";
}

chatForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const message = chatInput.value.trim();
  if (message === "") return;

  addChatMessage(message, true);
  chatInput.value = "";

  // Wait one second so it feels like the Specialist is typing
  setTimeout(function () {
    addChatMessage(getReply(message), false);
  }, 1000);
});
// ===== LIVE CHAT END =====


// ===== CONFIRMATION POPUP START =====
// Demo only: the form is not sent anywhere, it only shows the popup
const contactForm = document.getElementById("contact-form");
const confirmPopup = document.getElementById("confirm-popup");
const popupText = document.getElementById("popup-text");
const popupClose = document.getElementById("popup-close");

function openPopup() {
  confirmPopup.classList.remove("hidden");
  confirmPopup.classList.add("flex");
}

function closePopup() {
  confirmPopup.classList.add("hidden");
  confirmPopup.classList.remove("flex");
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("contact-name").value;
  popupText.textContent = "Thank you, " + name + "! We have received your message and will reply soon.";

  openPopup();
  contactForm.reset(); // clear the form
});

// Close with the button, by clicking the dark background, or with the Esc key
popupClose.addEventListener("click", closePopup);
confirmPopup.addEventListener("click", function (event) {
  if (event.target === confirmPopup) closePopup();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closePopup();
});
// ===== CONFIRMATION POPUP END =====