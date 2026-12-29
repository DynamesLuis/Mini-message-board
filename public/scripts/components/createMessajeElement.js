import {formatMessageDate} from "../utils/dateFormatter.js";

export function createMessageElement(message) {
  const $main = document.querySelector("main");
  const currentUser = $main.dataset.currentUser;
  const $article = document.createElement("article");
  $article.classList.add(
    "individual-message-container",
    `${message.username === currentUser ? "my-message" : "received-message"}`,
  );
  $article.dataset.messageId = message.id;

  const $messageInfo = document.createElement("div");
  $messageInfo.classList.add("message-info");

  const $messageUser = document.createElement("p");
  $messageUser.classList.add("message-user");
  $messageUser.textContent = message.username;

  const $messageDate = document.createElement("p");
  $messageDate.classList.add("message-date");

  $messageDate.textContent = formatMessageDate(message.added);

  const $messageText = document.createElement("p");
  $messageText.classList.add("message-text");
  $messageText.textContent = message.text;

  $messageInfo.append($messageUser, $messageDate);
  $article.append($messageInfo, $messageText);
  return $article;
}

