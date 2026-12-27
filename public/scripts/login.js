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
        const error = new Error(data.message);
        error.isHttpError = true;
        throw error;
      }

      return data;
    })
    .then((data) => {
      window.location.replace("/chat");
    })
    .catch((err) => {
      if (err.isHttpError) {
        $errormsg.textContent = err.message;
      } else {
        $errormsg.textContent =
          "Unable to connect to the server. Please try again.";
      }
    });
}
