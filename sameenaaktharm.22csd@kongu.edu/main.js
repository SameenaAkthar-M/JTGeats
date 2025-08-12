function showCounter(el) {
  const addBtn = el.querySelector(".add-btn");
  const counter = el.querySelector(".counter");

  if (addBtn) addBtn.classList.add("hidden");
  if (counter) counter.classList.remove("hidden");
}

function increment(event) {
  event.stopPropagation();
  const counterBox = event.target.closest(".counter");
  const countEl = counterBox.querySelector(".count");
  let count = parseInt(countEl.textContent);
  countEl.textContent = count + 1;
}

function decrement(event) {
  event.stopPropagation();
  const counterBox = event.target.closest(".counter");
  const countEl = counterBox.querySelector(".count");
  let count = parseInt(countEl.textContent);

  if (count > 1) {
    countEl.textContent = count - 1;
  } else {
    const addIconWrapper = counterBox.closest(".add-icon");
    addIconWrapper.querySelector(".add-btn").classList.remove("hidden");
    counterBox.classList.add("hidden");
  }
}

// Carousel Implementation

const carouselWrapper = document.querySelector(".carousel-wrapper");
const carouselTrack = document.getElementById("carousel-track");
const popularItems = document.querySelectorAll(".popular-item");
const prevBtn = document.querySelector(".left-btn");
const nextBtn = document.querySelector(".right-btn");

let itemsShow = 3;
let currentIndex = 0;
let itemWidth;
let gapWidth;
let slideWidth;

window.addEventListener("DOMContentLoaded", () => {
  prevBtn.querySelector("img").src = "./images/inactive_prev_btn.png";
  nextBtn.querySelector("img").src = "./images/inactive_btn_next.png";
});

const updateCarousel = () => {
  const newTransformValue = `translateX(-${
    currentIndex * (itemWidth + gapWidth)
  }px)`;
  carouselTrack.style.transform = newTransformValue;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex >= popularItems.length - itemsShow;

  prevBtn.querySelector("img").src = prevBtn.disabled
    ? "./images/inactive_prev_btn.png"
    : "./images/active_prev_btn.png";
  nextBtn.querySelector("img").src = nextBtn.disabled
    ? "./images/inactive_btn_next.png"
    : "./images/active_next_btn.svg";
};

const getItemsToShow = () => {
  const width = window.innerWidth;
  if (width < 768) return 1;
  if (width >= 768 && width <= 991) return 2;
  return 3;
};

const calculateSlideWidth = () => {
  itemsShow = getItemsToShow();
  if (popularItems.length > 0) {
    itemWidth = popularItems[0].offsetWidth;
    gapWidth = parseFloat(window.getComputedStyle(carouselTrack).gap);
    slideWidth = (itemWidth + gapWidth) * itemsShow;
    carouselWrapper.style.width = `${slideWidth}px`;
    carouselTrack.style.width = `${
      (itemWidth + gapWidth) * popularItems.length
    }px`;
    updateCarousel();
  }
};

function goToNextSlide() {
  if (currentIndex < popularItems.length - itemsShow) {
    currentIndex++;
    updateCarousel();

    nextBtn.classList.add("active");
    prevBtn.classList.remove("active");

    nextBtn.querySelector("img").src = "./images/active_next_btn.svg";

    prevBtn.querySelector("img").src = "./images/inactive_prev_btn.png";
  }
}

function goToPreviousSlide() {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();

    prevBtn.classList.add("active");
    nextBtn.classList.remove("active");

    prevBtn.querySelector("img").src = "./images/active_prev_btn.png";
    nextBtn.querySelector("img").src = "./images/inactive_btn_next.png";
  }
}

calculateSlideWidth();

nextBtn.addEventListener("click", goToNextSlide);

prevBtn.addEventListener("click", goToPreviousSlide);

document.addEventListener("keydown", (e) => {
  if (
    e.key === "ArrowRight" &&
    currentIndex < popularItems.length - itemsShow
  ) {
    goToNextSlide();
  } else if (e.key === "ArrowLeft" && currentIndex > 0) {
    goToPreviousSlide();
  }
});

window.addEventListener("resize", () => {
  currentIndex = 0;
  calculateSlideWidth();
});

function autoSlideCarousel() {
  setInterval(() => {
    if (currentIndex < popularItems.length - itemsShow) {
      goToNextSlide();
    } else {
      currentIndex = 0;
      updateCarousel();
      prevBtn.classList.remove("active");
      nextBtn.classList.add("active");

      prevBtn.querySelector("img").src = "./images/inactive_prev_btn.png";
      nextBtn.querySelector("img").src = "./images/active_next_btn.svg";
    }
  }, 5000);
}

autoSlideCarousel();

const hamburgerBtn = document.getElementById("hamburger-btn");
const mobileNav = document.getElementById("mobile-nav");

hamburgerBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
});

const modal = document.getElementById("dishModal");

function openModal() {
  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("active");
  document.body.classList.remove("modal-open");
}
window.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

// Modal

const form = document.querySelector(".request-form");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const dish = document.getElementById("dish-name").value.trim();
  const quantity = document.getElementById("quantity").value.trim();

  if (!name || !dish || !quantity) {
    alert("Please fill in all required fields.");
    return;
  }
  console.log("Form submitted successfully!");
  closeModal();
});

// About section video

const video = document.getElementById("about-video");
const playButton = document.getElementById("play-pause-btn");

video.addEventListener("click", () => {
  if (!video.paused) video.pause();
  playButton.style.display = "block";
});

playButton.addEventListener("click", (e) => {
  e.stopPropagation();
  video.play();
  playButton.style.display = "none";
});

video.addEventListener("play", () => {
  playButton.style.display = "none";
});
