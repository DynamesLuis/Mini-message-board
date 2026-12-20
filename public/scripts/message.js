import { createMessageElement } from "./components/createMessajeElement.js";
const $messageForm = document.querySelector(".chat-form");
const $messageInput = document.querySelector(".chat-form #text-input");
const $messageContainer = document.querySelector(".messages-container");
const $formError = document.querySelector(".form-error-chat");
const $sendBtn = document.querySelector(".send-btn");

$messageForm.addEventListener("submit", (e) => {
  e.preventDefault();
 
  const data = new FormData(e.currentTarget);
  const jsonString = JSON.stringify({ text: data.get("text") });
  saveMessage(jsonString);
});

function saveMessage(messageData) {
  $sendBtn.disabled = true;
  cleanErrorMsg();

  fetch("/messages", {
    method: "POST",
    body: messageData,
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then(async (response) => {
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      return data;
    })
    .then((data) => {
      const newMessage = data.newMessage;
      const $msgElement = createMessageElement(newMessage);
      $messageContainer.append($msgElement);
      $messageInput.value = "";
    })
    .catch((err) => {
      $formError.textContent = err.message;
      $formError.classList.remove("hidden");
    })
    .finally(() => {
      $sendBtn.disabled = false;
    });
}

function cleanErrorMsg() {
  $formError.textContent = "";
  $formError.classList.add("hidden");
}
