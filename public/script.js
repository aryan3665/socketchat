const socket = io();

const messages = document.getElementById("messages");

const input = document.getElementById("messageInput");

const button = document.getElementById("sendBtn");

function addMessage(text, type) {
  const div = document.createElement("div");

  div.innerText = text;

  div.classList.add(type);

  messages.appendChild(div);

  messages.scrollTop = messages.scrollHeight;
}

// Button click
button.addEventListener("click", sendMessage);

// Enter key
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function sendMessage() {
  const text = input.value.trim();

  if (text === "") return;

  // Apne browser me turant dikhao
  addMessage(text, "me");

  // Server ko bhejo
  socket.emit("message", text);

  input.value = "";
}

// Dusre user ka message
socket.on("message", (msg) => {
  addMessage(msg, "other");
});
