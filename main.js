// Slide navigation
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function showSlide(n) {
	// Hide all slides

	for (let i = 1; i <= totalSlides; i++) {
		const slide = document.getElementById(`slide-${i}`);
		slide.classList.remove("active");
		slide.classList.add("slide-enter");
	}
	// Show current slide
	const activeSlide = document.getElementById(`slide-${n + 1}`);
	activeSlide.classList.remove("slide-enter");
	activeSlide.classList.add("active");

	// Update counter
	document.getElementById("slideCounter").textContent = `${
		n + 1
	} / ${totalSlides}`;

	// Update dots
	const dots = document.querySelectorAll(".slide-dot");
	dots.forEach((dot, index) => {
		if (index === n) {
			dot.classList.add("active");
			dot.classList.remove("bg-gray-300");
			dot.classList.add("bg-blue-500");
		} else {
			dot.classList.remove("active");
			dot.classList.remove("bg-blue-500");
			dot.classList.add("bg-gray-300");
		}
	});

	// Update button states
	const prevBtn = document.getElementById("prevBtn");
	const nextBtn = document.getElementById("nextBtn");

	prevBtn.disabled = n === 0;
	nextBtn.disabled = n === totalSlides - 1;

	if (n === 0) {
		prevBtn.classList.add("opacity-50", "cursor-not-allowed");
	} else {
		prevBtn.classList.remove("opacity-50", "cursor-not-allowed");
	}

	if (n === totalSlides - 1) {
		nextBtn.classList.add("opacity-50", "cursor-not-allowed");
	} else {
		nextBtn.classList.remove("opacity-50", "cursor-not-allowed");
	}

	currentSlide = n;
}

function nextSlide() {
	if (currentSlide < totalSlides - 1) {
		showSlide(currentSlide + 1);
	}
}

function previousSlide() {
	if (currentSlide > 0) {
		showSlide(currentSlide - 1);
	}
}

// Add click handlers to dots
document.querySelectorAll(".slide-dot").forEach((dot, index) => {
	dot.addEventListener("click", () => {
		showSlide(index);
	});
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
	if (e.key === "ArrowRight") {
		nextSlide();
	} else if (e.key === "ArrowLeft") {
		previousSlide();
	}
});

// Initialize first slide
showSlide(0);
