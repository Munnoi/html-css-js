/* =====================
   MOBILE MENU
===================== */
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}

/* =====================
   DARK MODE
===================== */
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

// load saved mode
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark");
}

/* =====================
   EMAILJS CONTACT FORM
===================== */

// Replace with your EmailJS public key
emailjs.init("epO0Y9_Y1FD3Gx822");

document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const params = {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      message: document.getElementById("message").value,
    };

    const status = document.getElementById("form-status");
    status.innerText = "Sending...";

    emailjs
      .send("service_x7vuzb2", "template_k8okbah", params)
      .then(() => {
        status.innerText = "Message sent successfully! ✔️";
        status.style.color = "green";
        document.getElementById("contact-form").reset();
      })
      .catch((err) => {
        status.innerText = "Failed to send message ❗";
        status.style.color = "red";
        console.error(err);
      });
  });
