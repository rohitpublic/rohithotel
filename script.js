// ROHIT HOTEL website interactions
// Replace this demo number with the hotel's WhatsApp number, including country code.
const HOTEL_WHATSAPP = "91XXXXXXXXXX";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.textContent = "☰";
  });
});

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
if (checkin && checkout) {
  checkin.min = localDate;
  checkout.min = localDate;
  checkin.addEventListener("change", () => {
    checkout.min = checkin.value || localDate;
    if (checkout.value && checkout.value <= checkin.value) checkout.value = "";
  });
}

function openWhatsApp(message) {
  if (HOTEL_WHATSAPP.includes("X")) {
    alert("Please add the hotel's WhatsApp number in script.js first. Search for HOTEL_WHATSAPP.");
    return;
  }
  const url = `https://wa.me/${HOTEL_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("bookingForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const inDate = checkin.value;
  const outDate = checkout.value;
  if (!inDate || !outDate || outDate <= inDate) {
    alert("Please select a valid check-in and check-out date.");
    return;
  }
  const room = document.getElementById("roomChoice").value;
  const guests = document.getElementById("guests").value;
  const message = `Hello ROHIT HOTEL, I would like to enquire about a booking.\nRoom: ${room}\nCheck-in: ${inDate}\nCheck-out: ${outDate}\nGuests: ${guests}\nPlease share availability and the final price.`;
  openWhatsApp(message);
});

document.querySelectorAll("[data-room]").forEach(button => {
  button.addEventListener("click", () => {
    const room = button.dataset.room;
    document.getElementById("roomChoice").value = room;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    document.getElementById("checkin").focus({ preventScroll: true });
  });
});

document.getElementById("whatsappLink")?.addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Hello ROHIT HOTEL, I would like to know more about room availability and bookings.");
});

document.getElementById("year").textContent = new Date().getFullYear();
