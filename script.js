const button = document.getElementById("demoButton");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  // Intentional issue for the Fork + PR demo
//"Your Pull Request fix works!";
  message.textContent =
    "Your Pull Request fix works! This is a changed message.";
});
