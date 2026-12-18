const $loginForm = document.querySelector(".login-form");
const $errormsg = document.querySelector(".form-error");

$loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const jsonString = JSON.stringify({ username: data.get("username") });
  saveSession(jsonString);
});

function saveSession(userData) {
  fetch("/sessions", {
    method: "POST",
    body: userData,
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
      window.location.replace("/chat");
    })
    .catch((err) => {
      $errormsg.textContent = err.message;
    });
}
