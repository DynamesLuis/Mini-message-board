import { createMessageElement } from "./components/createMessajeElement.js";
import { formatMessageDate } from "./utils/dateFormatter.js";
const $messageForm = document.querySelector(".chat-form");
const $messageInput = document.querySelector(".chat-form #text-input");
const $messageContainer = document.querySelector(".messages-container");
const $main = document.querySelector("main");
const $formError = document.querySelector(".form-error-chat");
const $sendBtn = document.querySelector(".send-btn");
const $chatTime = document.querySelector(".chat-time");
const $chatPreview = document.querySelector(".chat-preview");
let lastMessageId = $main.dataset.lastMessageId || null;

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
      updatePreviewChat(newMessage);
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

function getNewMessages() {
  const url =
    lastMessageId === null
      ? "/messages"
      : `/messages?lastMessageId=${lastMessageId}`;
  fetch(url)
    .then(async (response) => {
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      return data;
    })
    .then((data) => {
      const messages = data.messages;
      messages.forEach((message) => {
        const $messageSend = $messageContainer.querySelector(
          `[data-message-id="${message.id}"]`,
        );
        if (!$messageSend) {
          const $msgElement = createMessageElement(message);
          $messageContainer.append($msgElement);
        }
      });
      if (messages.length > 0) {
        const lastMessage = messages.at(-1);
        lastMessageId = lastMessage.id;
        updatePreviewChat(lastMessage);
      }
    })
    .catch((err) => {
      console.log(err);
    });
}

function updatePreviewChat(message) {
  $chatPreview.textContent = message.text;
  $chatTime.textContent = formatMessageDate(message.added);
}

setInterval(getNewMessages, 3000);
