const phone = "917983809010";
const nav = document.querySelector(".main-nav");
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const lines = [
    "Hello Aqua Print Enterprises! I would like to enquire about customized water bottle labels.",
    "",
    `Name: ${data.get("name")}`,
    `Business: ${data.get("business")}`,
    `City: ${data.get("city") || "Not specified"}`,
    `Bottle size: ${data.get("size")}`,
    `Approx. quantity: ${data.get("quantity") || "Not specified"}`,
    `Requirement: ${data.get("requirement")}`,
    `Additional details: ${data.get("message") || "None"}`
  ];
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
});

const panel = document.getElementById("chatPanel");
const launcher = document.getElementById("chatLauncher");
const messages = document.getElementById("chatMessages");
const input = document.getElementById("chatInput");
function toggleChat(open) {
  panel.classList.toggle("open", open);
  panel.setAttribute("aria-hidden", String(!open));
  if (open) setTimeout(() => input.focus(), 100);
}
launcher.addEventListener("click", () => toggleChat(!panel.classList.contains("open")));
document.getElementById("closeChat").addEventListener("click", () => toggleChat(false));

function addMessage(text, who) {
  const div = document.createElement("div");
  div.className = who === "user" ? "user-message" : "bot-message";
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}
function getReply(message) {
  const q = message.toLowerCase();
  if (/size|250|500|1 ?l|litre|liter/.test(q))
    return "We currently list three bottle size options: 250 ml, 500 ml and 1 Litre. Tell us which size and approximate quantity you need, and our team will confirm availability.";
  if (/price|cost|rate|quote|quotation|minimum|moq|quantity|order|bulk/.test(q))
    return "Pricing depends on your bottle size, quantity and customization requirements. Please share your details through the enquiry form or WhatsApp so our team can prepare a quote.";
  if (/service|restaurant|cafe|café|event|corporate|business|brand|label|logo|design/.test(q))
    return "Aqua Print Enterprises helps with customized water bottle label branding for restaurants, cafés, corporate requirements, events and bulk business enquiries. You can share your logo and design preferences with us on WhatsApp.";
  if (/how|process|start|begin|enquir|contact|whatsapp/.test(q))
    return "It’s simple: share your name, business, bottle size and quantity. You can also send your logo. Tap the WhatsApp button or fill out the Request a Quote form and it will prepare a message for our team.";
  if (/address|location|where|moradabad/.test(q))
    return "We are based at Shri Ram Nagar Colony, near Ramlila Ground, Linepar, Moradabad, Uttar Pradesh.";
  if (/email|mail|phone|call|number/.test(q))
    return "You can call or WhatsApp us at +91 79838 09010, or email aquaprint.business@gmail.com.";
  if (/hi|hello|namaste|hey/.test(q))
    return "Hello! 😊 Welcome to Aqua Print Enterprises. I can help with bottle sizes, services, pricing enquiries and how to place an order. What would you like to know?";
  return "I can help with bottle sizes (250 ml, 500 ml and 1 Litre), customized label services, quote enquiries and contact details. For a specific order, our team can assist directly on WhatsApp.";
}
function showTyping() {
  const typing = document.createElement("div");
  typing.className = "bot-message typing-indicator";
  typing.setAttribute("aria-label", "AquaBot is typing");
  typing.innerHTML = '<span></span><span></span><span></span>';
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;
  return typing;
}
function sendChat(text) {
  const value = (text || "").trim();
  if (!value) return;
  addMessage(value, "user");
  input.value = "";
  const typing = showTyping();
  // A short natural pause makes the assistant feel like it is composing a reply.
  const delay = Math.min(1150, Math.max(650, 520 + getReply(value).length * 5));
  setTimeout(() => {
    typing.remove();
    addMessage(getReply(value), "bot");
  }, delay);
}
document.getElementById("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  sendChat(input.value);
});
document.querySelectorAll(".quick-questions button").forEach(btn => {
  btn.addEventListener("click", () => sendChat(btn.dataset.question));
});