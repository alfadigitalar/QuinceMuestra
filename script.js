// Set the date we're counting down to
const countDownDate = new Date("Oct 10, 2026 21:00:00").getTime();

// Countdown
const x = setInterval(function () {
  const now = new Date().getTime();
  const distance = countDownDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
  document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
  document.getElementById("minutes").innerHTML =
    minutes < 10 ? "0" + minutes : minutes;
  document.getElementById("seconds").innerHTML =
    seconds < 10 ? "0" + seconds : seconds;

  if (distance < 0) {
    clearInterval(x);
    document.getElementById("timer").innerHTML = "¡Llegó el gran día!";
  }
}, 1000); // 1 second update

// Scroll Reveal
// Scroll Reveal (Intersection Observer)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      // Optional: Stop observing once revealed
      // observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});

// --- Feature: Gift Toggle ---
function toggleGift(type) {
  const el = document.getElementById(type + "-info");
  if (el) {
    el.classList.toggle("hidden");
  }
}

// --- Feature: Custom Alert ---
function showAlert(title, message) {
  document.getElementById("alert-title").innerText = title;
  document.getElementById("alert-message").innerText = message;

  // Show modal
  const modal = document.getElementById("custom-alert");
  modal.classList.remove("hidden");
}

function closeAlert() {
  document.getElementById("custom-alert").classList.add("hidden");
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(
    function () {
      showAlert("¡Copiado!", "El CBU ha sido copiado al portapapeles.");
    },
    function (err) {
      console.error("Error al copiar: ", err);
    },
  );
}

// --- Feature: Advanced RSVP ---
function toggleForm(isAttending) {
  const attendingFields = document.getElementById("attending-fields");
  const notAttendingFields = document.getElementById("not-attending-fields");
  const attendingInputs = attendingFields.querySelectorAll("input");
  const notAttendingInputs = notAttendingFields.querySelectorAll("input");

  if (isAttending) {
    attendingFields.classList.remove("hidden");
    notAttendingFields.classList.add("hidden");
    attendingInputs.forEach((i) => (i.required = true));
    notAttendingInputs.forEach((i) => (i.required = false));
    // Companions might be hidden, don't require them yet
    toggleCompanions();
  } else {
    attendingFields.classList.add("hidden");
    notAttendingFields.classList.remove("hidden");
    attendingInputs.forEach((i) => (i.required = false));
    notAttendingInputs.forEach((i) => (i.required = true));
  }
}

function addNotAttending() {
  const list = document.getElementById("not-attending-list");
  const count = list.children.length + 1;

  const div = document.createElement("div");
  div.className = "not-attending-item";
  div.innerHTML = `
        <button type="button" class="btn-remove" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
        <h5>Persona ${count}</h5>
        <input type="text" name="na_name_${count}" placeholder="Nombre" required>
        <input type="text" name="na_lastname_${count}" placeholder="Apellido" required>
        <input type="number" name="na_dni_${count}" placeholder="DNI" required>
    `;
  list.appendChild(div);
}

function toggleCompanions() {
  const checkbox = document.getElementById("has-companions");
  const container = document.getElementById("companions-container");
  const mainRequired =
    document.getElementById("attending-fields").classList.contains("hidden") ===
    false;

  if (checkbox.checked && mainRequired) {
    container.classList.remove("hidden");
    // If there are zero fields, add one by default
    if (document.getElementById("companions-list").children.length === 0) {
      addCompanion();
    }
  } else {
    container.classList.add("hidden");
  }
}

function addCompanion() {
  const list = document.getElementById("companions-list");
  const count = list.children.length + 1;

  const div = document.createElement("div");
  div.className = "companion-item";
  div.innerHTML = `
        <button type="button" class="btn-remove" onclick="this.parentElement.remove()"><i class="fas fa-times"></i></button>
        <h5>Acompañante ${count}</h5>
        <input type="text" name="comp_name_${count}" placeholder="Nombre" required>
        <input type="text" name="comp_lastname_${count}" placeholder="Apellido" required>
        <input type="number" name="comp_dni_${count}" placeholder="DNI" required>
    `;
  list.appendChild(div);
}

// Form Submit
document.getElementById("rsvp-form").addEventListener("submit", function (e) {
  e.preventDefault();
  showAlert("¡Muchas Gracias!", "Tu confirmación ha sido enviada con éxito.");
});

// Character Counter
const messageInput = document.getElementById("message");
const charCount = document.getElementById("char-count");

messageInput.addEventListener("input", function () {
  const currentLength = this.value.length;
  charCount.textContent = `${currentLength}/300`;
});

// Initialize form state
toggleForm(true);
