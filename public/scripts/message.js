const $messageForm = document.querySelector(".chat-form");
$messageForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(e.currentTarget);
  const jsonString = JSON.stringify({ text: data.get("text") });
  saveMessage(jsonString);
});

function saveMessage(messageData) {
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
      console.log(data);
    })
    .catch((err) => {
      console.log(err.message);
    });
}
