// -----------------------------
// Helper: query selector shortcut
// -----------------------------
function $(selector, root = document) {
	return root.querySelector(selector);
}

// -----------------------------
// Clock: show the current time
// -----------------------------
function startClock() {
	const clockElement = $("#clock");
	const yearElement = $("#year");
	if (!clockElement) return;

	function tick() {
		const now = new Date();
		const hours = String(now.getHours()).padStart(2, "0");
		const minutes = String(now.getMinutes()).padStart(2, "0");
		const seconds = String(now.getSeconds()).padStart(2, "0");

		clockElement.textContent = `${hours}:${minutes}:${seconds}`;
		if (yearElement) yearElement.textContent = String(now.getFullYear());
	}

	tick(); // update immediately
	return setInterval(tick, 1000); // then keep updating every second
}

// -----------------------------
// Tips: rotate through helpful reminders
// -----------------------------
const tips = [
	"Stay hydrated and aim for a balanced, colorful diet.",
	"Regular screenings can improve early detection. Ask your doctor what's right for you.",
	"Move your body daily: even a 20-minute walk supports overall health.",
	"Quit smoking and limit alcohol; both reduce cancer risks.",
	"Prioritize sleep and stress management for long-term wellbeing."
];

function startTipsRotation() {
	const tipElement = $("#tip");
	if (!tipElement) return;

	let index = 0;
	function showNextTip() {
		tipElement.textContent = tips[index % tips.length];
		index += 1;
	}

	showNextTip(); // show first tip instantly
	return setInterval(showNextTip, 7000); // change every 7 seconds
}

// -----------------------------
// Form: simple front-end validation + UX
// -----------------------------
function initForm() {
	const form = $("#contactForm");
	if (!form) return;

	const nameInput = $("#name");
	const emailInput = $("#email");
	const messageInput = $("#message");
	const nameError = $("#nameError");
	const emailError = $("#emailError");
	const messageError = $("#messageError");
	const formStatus = $("#formStatus");

	// Basic inline validators
	function validateName() {
		if (!nameInput.value.trim()) {
			nameError.textContent = "Please enter your name.";
			return false;
		}
		nameError.textContent = "";
		return true;
	}

	function validateEmail() {
		const value = emailInput.value.trim();
		const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
		if (!emailLooksValid) {
			emailError.textContent = "Please enter a valid email address.";
			return false;
		}
		emailError.textContent = "";
		return true;
	}

	function validateMessage() {
		if (!messageInput.value.trim()) {
			messageError.textContent = "Please write a brief message.";
			return false;
		}
		messageError.textContent = "";
		return true;
	}

	// Provide feedback as the user leaves each field
	nameInput.addEventListener("blur", validateName);
	emailInput.addEventListener("blur", validateEmail);
	messageInput.addEventListener("blur", validateMessage);

	// Prevent submit if something is missing
	form.addEventListener("submit", function handleSubmit(event) {
		event.preventDefault();

		const allValid = [validateName(), validateEmail(), validateMessage()].every(Boolean);
		if (!allValid) {
			formStatus.textContent = "";
			return;
		}

		// No backend in this demo: show a friendly success message instead.
		const payload = {
			name: nameInput.value.trim(),
			email: emailInput.value.trim(),
			message: messageInput.value.trim()
		};

		console.info("Form submitted (no backend):", payload);
		formStatus.textContent = "Thank you! Your message is ready to be sent.";
		form.reset();
	});
}

// -----------------------------
// Kick off everything once DOM is ready
// -----------------------------
window.addEventListener("DOMContentLoaded", function () {
	startClock();
	startTipsRotation();
	initForm();
});


