const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";
  appendMessage("bot", "Gemini is thinking...");

  try {
    const response = await fetch("/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: userMessage }),
    });

    const data = await response.json();
    const botMessageText = data.response;

    const thinkingMsg = chatBox.querySelector(".message.bot:last-child");
    thinkingMsg.textContent = botMessageText;
  } catch (error) {
    console.error("Error:", error);
    const thinkingMsg = chatBox.querySelector(".message.bot:last-child");
    thinkingMsg.textContent = "Sorry, something went wrong. Please try again.";
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
