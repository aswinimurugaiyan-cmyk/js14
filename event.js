const form = document.getElementById("bookingForm");
const qtyDisplay = document.getElementById("ticketQty");
const totalDisplay = document.getElementById("totalPrice");
const bookingList = document.getElementById("bookingList");

let qty = 1;
let ticketType = "Regular";

const prices = {
  Regular: 500,
  VIP: 1000,
  Student: 300
};

// 💰 Calculate and update total price
function updateTotal() {
  const total = prices[ticketType] * qty;
  totalDisplay.textContent = `Total: ₹${total}`;
  sessionStorage.setItem("currentBooking", JSON.stringify({ ticketType, qty, total }));
}

// ➕ Increase quantity
document.getElementById("increaseQty").addEventListener("click", () => {
  qty++;
  qtyDisplay.textContent = qty;
  updateTotal();
});

// ➖ Decrease quantity
document.getElementById("decreaseQty").addEventListener("click", () => {
  if (qty > 1) {
    qty--;
    qtyDisplay.textContent = qty;
    updateTotal();
  }
});

// 🎫 Ticket type change
document.querySelectorAll("input[name='ticketType']").forEach(radio => {
  radio.addEventListener("change", e => {
    ticketType = e.target.value;
    updateTotal();
  });
});

// 🌟 Focus & Blur validation
form.querySelectorAll("input").forEach(input => {
  input.addEventListener("focus", e => {
    e.target.style.borderColor = "#4f46e5";
  });
  input.addEventListener("blur", e => {
    e.target.style.borderColor = "#ccc";
  });
});

// 🧾 Submit booking
form.addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const eventDate = document.getElementById("eventDate").value;

  if (!name || !email.includes("@") || !/^\d{10}$/.test(phone) || !eventDate) {
    alert("⚠ Please fill all details correctly.");
    return;
  }

  const total = prices[ticketType] * qty;
  const booking = {
    id: Date.now(),
    name,
    email,
    phone,
    eventDate,
    ticketType,
    qty,
    total
  };

  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  sessionStorage.removeItem("currentBooking");
  form.reset();
  qty = 1;
  ticketType = "Regular";
  qtyDisplay.textContent = "1";
  updateTotal();
  renderBookings();
});

// 🗑 Event Delegation — Delete Booking
bookingList.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    const id = +e.target.dataset.id;
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings = bookings.filter(b => b.id !== id);
    localStorage.setItem("bookings", JSON.stringify(bookings));
    renderBookings();
  }
});

// 🧱 Render all bookings
function renderBookings() {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookingList.innerHTML = "";

  bookings.forEach(b => {
    const div = document.createElement("div");
    div.className = "booking-item";
    div.innerHTML = `
      <strong>${b.name}</strong> (${b.email})<br>
      ${b.eventDate} - ${b.ticketType} × ${b.qty}<br>
      <b>Total:</b> ₹${b.total}
      <button class="delete-btn" data-id="${b.id}">Delete</button>
    `;
    bookingList.appendChild(div);
  });
}

// ♻ Restore progress from sessionStorage
window.addEventListener("load", () => {
  const saved = JSON.parse(sessionStorage.getItem("currentBooking"));
  if (saved) {
    ticketType = saved.ticketType;
    qty = saved.qty;
    qtyDisplay.textContent = qty;
    document.querySelector(`input[value="${ticketType}"]`).checked = true;
    updateTotal();
  } else {
    updateTotal();
  }
  renderBookings();
});
