// Set the target date to April 4th, 2026, at 10:00:00 AM
const weddingDate = new Date("April 4, 2026 10:00:00").getTime();

// The rest of your countdown timer logic remains the same:
const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update the HTML elements
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

    // When the time is up
    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "<h3>HAPPY WEDDING DAY!</h3>";
    }
}, 1000);

// Keep your countdown code at the top as it is...

const storyPhotos = [
    "pic/IMG-20260301-WA0015.jpg",
    "pic/IMG-20260301-WA0016.jpg",
    "pic/IMG-20260301-WA0017.jpg",
    "pic/IMG-20260301-WA0019.jpg",
];

let currentPhoto = 0;

function changePhoto() {
    const image = document.getElementById("storyImage");
    
    if (!image) {
        console.error("Slideshow error: Element #storyImage not found!");
        return;
    }

    currentPhoto++;

    if (currentPhoto >= storyPhotos.length) {
        currentPhoto = 0;
    }

    // Apply a quick fade out effect
    image.style.opacity = 0;

    setTimeout(() => {
        image.src = storyPhotos[currentPhoto];
        image.style.opacity = 1;
    }, 500);
}

// Ensure the DOM is fully loaded before starting the timer
document.addEventListener("DOMContentLoaded", () => {
    setInterval(changePhoto, 3000);
});
const btn = document.getElementById("openFormBtn");
const form = document.getElementById("formContainer");

btn.addEventListener("click", () => {

if(form.style.display === "block"){
form.style.display = "none";
btn.innerText = "Fill RSVP Form";
}else{
form.style.display = "block";
btn.innerText = "Hide Form";
}

});
const slider = document.querySelector('.account-slider');

function autoScroll() {
    // If we are at the end, go back to start, otherwise scroll right
    if (slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
        slider.scrollBy({ left: 240, behavior: 'smooth' });
    }
}

// Scroll every 5 seconds
setInterval(autoScroll, 5000);