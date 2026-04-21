// Change text
function changeText() {
  document.getElementById("text").innerText = "Hello JavaScript!";
}

// Counter
let count = 0;

function increment() {
  count++;
  document.getElementById("counter").innerText = count;
}

// Form validation
function validateForm(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message");

  if (name === "" || email === "") {
    message.style.color = "red";
    message.innerText = "Please fill out all fields!";
  } else {
    message.style.color = "green";
    message.innerText = "Form submitted successfully!";
  }
}