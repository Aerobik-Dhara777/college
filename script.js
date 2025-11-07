// Smooth scrolling for navigation links
const navLinks = document.querySelectorAll(".nav-links a")

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const targetId = link.getAttribute("href")
    const targetElement = document.querySelector(targetId)

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("scroll-animate")
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observe all cards and sections for scroll animations
const animatableElements = document.querySelectorAll(".artist-card, .album-card, .stat")
animatableElements.forEach((element) => {
  observer.observe(element)
})

// Play button interactions
const playButtons = document.querySelectorAll(".play-button")

playButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()
    button.style.animation = "glow 0.6s ease-out"

    setTimeout(() => {
      button.style.animation = ""
    }, 600)
  })
})

// Follow button interactions
const followButtons = document.querySelectorAll(".follow-button")

followButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()
    if (button.textContent === "Follow") {
      button.textContent = "Following"
      button.style.backgroundColor = "rgba(214, 168, 85, 0.5)"
    } else {
      button.textContent = "Follow"
      button.style.backgroundColor = "var(--gold)"
    }
  })
})

// CTA button interactions
const ctaButton = document.querySelector(".cta-button")
const exploreButton = document.querySelector(".explore-button")

const handleButtonClick = (button) => {
  button.addEventListener("click", () => {
    alert("Welcome to SoundWave! Start your music journey today.")
  })
}

if (ctaButton) handleButtonClick(ctaButton)
if (exploreButton) handleButtonClick(exploreButton)

// Add scroll effect to header
let lastScrollTop = 0
const header = document.querySelector(".header")

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop

  if (scrollTop > lastScrollTop) {
    // Scrolling down
    header.style.transform = "translateY(-100%)"
    header.style.transition = "transform 0.3s ease"
  } else {
    // Scrolling up
    header.style.transform = "translateY(0)"
    header.style.transition = "transform 0.3s ease"
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop
})

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Music homepage loaded successfully")
})

window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        loader.style.transform = "translateY(-100%)";
    }, 4000); // 4 seconds
});


