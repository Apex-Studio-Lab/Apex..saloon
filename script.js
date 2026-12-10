
// YOUR SALON WHATSAPP NUMBER
// Country code ke saath, bina + ya space ke.
const whatsappNumber = "917909637811";

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
  navMenu.classList.toggle("active");
});

// Menu click par close
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Set minimum appointment date to today
const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// WhatsApp direct message
function openWhatsApp() {
  const message = "Hello Kora Salon! I want to enquire about your salon services.";

  const url = "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}

// Appointment form
document.getElementById("bookingForm")
  .addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !service || !date || !time) {
      alert("Please fill all required details.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Please enter a valid 10 digit mobile number.");
      return;
    }

    const appointmentMessage =
      `🌸 NEW APPOINTMENT REQUEST
----------------------------

Hello Kora Unisex Salon!

👤 Customer Name: ${name}
📞 Customer Phone: ${phone}

💇 Service: ${service}
📅 Appointment Date: ${date}
⏰ Preferred Time: ${time}

📝 Additional Message:
${message || "No additional message"}

----------------------------
Please confirm my appointment.

Thank You!`;

    const whatsappURL = "https://wa.me/" + whatsappNumber + "text=" + encodeURlComponent(appointmentMessage);

    "https://wa.me/" + whatsappNumber +
      "?text=" + encodeURIComponent(appointmentMessage);
    window.location.href = (whatsappURI);
    window.open(whatsappURI,"\_blank");
  });
