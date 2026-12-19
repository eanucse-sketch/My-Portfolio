// footer live date-time
function updateLiveDateTime() {
  const clockElement = document.getElementById("live-datetime");
  if (clockElement) {
    const now = new Date();
    clockElement.textContent = now.toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium"
    });
  }
}
setInterval(updateLiveDateTime, 1000);
updateLiveDateTime();


// contact form validation
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const address = document.getElementById("address").value.trim();
      const message = document.getElementById("message").value.trim();
      const feedback = document.getElementById("formFeedback");

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phonePattern = /^[0-9+\-\s]{7,15}$/;

      if (!name || !email || !phone || !address || !message) {
        feedback.innerHTML = '<div class="alert alert-danger">All fields are required.</div>';
        return;
      }

      if (!emailPattern.test(email)) {
        feedback.innerHTML = '<div class="alert alert-danger">Please enter a valid email address.</div>';
        return;
      }

      if (!phonePattern.test(phone)) {
        feedback.innerHTML = '<div class="alert alert-danger">Please enter a valid phone number.</div>';
        return;
      }

      feedback.innerHTML = '<div class="alert alert-success">Thank you! Your message has been sent successfully.</div>';
      contactForm.reset();
    });
  }
});
