const form = document.getElementById("appointmentForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value;
  message.textContent = "Thank you, " + name + "! Your request is received. We will contact you shortly.";
  form.reset();
});

const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

chatToggle.addEventListener("click", () => chatBox.classList.toggle("hidden"));

function addMessage(text, type) {
  const p = document.createElement("p");
  p.className = type;
  p.textContent = text;
  chatMessages.appendChild(p);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function reply(question) {
  const q = question.toLowerCase();
  if (q.includes("time") || q.includes("open")) return "We are open Monday to Saturday, 9 AM to 8 PM. Sunday closed.";
  if (q.includes("service") || q.includes("treatment")) return "We offer cleaning, braces, implants and root canal treatment.";
  if (q.includes("appointment") || q.includes("book")) return "You can book using the form on this page. Share your name, phone and service.";
  if (q.includes("price") || q.includes("cost")) return "Pricing depends on the treatment. Please book a consultation for an exact quote.";
  return "Thanks for your question. Our team will help you. Please use the appointment form.";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, "user");
  chatInput.value = "";
  setTimeout(() => addMessage(reply(text), "bot"), 400);
});
