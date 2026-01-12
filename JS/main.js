// ===================== Elements =====================
let allLinks = document.querySelectorAll("header ul a");
let drop = document.querySelector(".dropdown");
let icon = document.querySelector(".toggle-menu");

let section = document.querySelector(".our-skills");
let progressSpans = document.querySelectorAll(".our-skills .prog span");
let progressTwoSpans = document.querySelectorAll(".our-skills .prog-text span");

const stats = document.querySelector(".stats");
const numbers = document.querySelectorAll(".stats .number");

let scrollBtn = document.querySelector(".scroll-to-top i");
const year = document.querySelector(".year");
const currentYear = new Date().getFullYear();

// ===================== Flags =====================
let statsStarted = false;
let skillsStarted = false;

// ===================== Scroll To Section =====================
function scrollToSomeWhere(elements) {
  elements.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector(e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}
scrollToSomeWhere(allLinks);

// ===================== Mobile Menu =====================
icon.addEventListener("click", (e) => {
  e.stopPropagation();
  drop.classList.toggle("open");
});

document.addEventListener("click", () => {
  drop.classList.remove("open");
});

// ===================== Scroll Events =====================
window.onscroll = function () {
  // Scroll To Top Button
  if (scrollY >= 600) {
    scrollBtn.style.cssText = "right:20px; opacity:1;";
  } else {
    scrollBtn.style.cssText = "right:-40px; opacity:0;";
  }

  // Skills Animation
  if (window.scrollY >= section.offsetTop - 200) {
    if (!skillsStarted) {
      handleProgress(progressSpans);
      progressTwoSpans.forEach((span) => animateCounter(span));
      skillsStarted = true;
    }
  }

  // Stats Counter
  if (window.scrollY >= stats.offsetTop - 200) {
    if (!statsStarted) {
      numbers.forEach((num) => startCount(num));
      statsStarted = true;
    }
  }
};

// ===================== Scroll To Top =====================
scrollBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

// ===================== Skills Progress =====================
function handleProgress(spans) {
  spans.forEach((span) => {
    span.style.transition = "width 1.5s linear";
    span.style.width = span.dataset.progress;
  });
}

// ===================== Skills Counter =====================
function animateCounter(ele) {
  let end = +ele.dataset.progress;
  let duration = 1500;
  let stepTime = duration / end;
  let count = 0;

  let counter = setInterval(() => {
    count++;
    ele.textContent = count + "%";
    if (count === end) clearInterval(counter);
  }, stepTime);
}

// ===================== Stats Counter =====================
function startCount(ele) {
  let goal = +ele.dataset.gool;
  let duration = 2000;
  let stepTime = duration / goal;

  let counter = setInterval(() => {
    ele.textContent++;
    if (+ele.textContent === goal) clearInterval(counter);
  }, stepTime);
}

// ===================== Footer Year =====================
year.textContent = currentYear;
