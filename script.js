// ==================== FLOATING HEARTS GENERATOR ====================
const heartsContainer = document.getElementById("heartsContainer");
const sparklesContainer = document.getElementById("sparklesContainer");
const heartSymbols = ["❤️", "💕", "💖", "💗", "💓", "💝", "🌹"];

function createHeart() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent =
    heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.animationDuration = 10 + Math.random() * 8 + "s";
  heart.style.animationDelay = Math.random() * 3 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 20000);
}

function generateHearts() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!prefersReducedMotion) {
    setInterval(createHeart, 2500);
    for (let i = 0; i < 6; i++) {
      setTimeout(createHeart, i * 500);
    }
  }
}

// ==================== SPARKLE EFFECTS ====================
function createSparkle(x, y) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";
  sparkle.style.animationDelay = Math.random() * 0.5 + "s";

  sparklesContainer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 3000);
}

function generateRandomSparkles() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!prefersReducedMotion) {
    setInterval(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      createSparkle(x, y);
    }, 800);
  }
}

// ==================== SMOOTH SCROLLING ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offset = 90;
      const targetPosition = target.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.style.background = "rgba(11, 16, 32, 0.98)";
    navbar.style.boxShadow = "0 8px 35px rgba(0, 0, 0, 0.4)";
    navbar.style.borderBottom = "1px solid rgba(255, 92, 138, 0.3)";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.05)";
    navbar.style.boxShadow = "none";
    navbar.style.borderBottom = "1px solid rgba(255, 255, 255, 0.1)";
  }
});

// ==================== INTERSECTION OBSERVER FOR REVEAL ANIMATIONS ====================
const revealElements = document.querySelectorAll(".reveal-element");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add("revealed");

          // Create sparkles when element reveals
          if (
            entry.target.classList.contains("featured-photo-wrapper") ||
            entry.target.classList.contains("image-card")
          ) {
            createSparklesBurst(entry.target);
          }
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -80px 0px",
  },
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// ==================== TEXT REVEAL ANIMATIONS ====================
const textReveals = document.querySelectorAll(".text-reveal");

const textRevealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, delay);
        textRevealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.3,
  },
);

textReveals.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(20px)";
  element.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
  textRevealObserver.observe(element);
});

// ==================== IMAGE CARDS ANIMATION ====================
const imageCards = document.querySelectorAll(".image-card");

imageCards.forEach((card, index) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(50px) scale(0.95)";

  const cardObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.transition =
              "all 1s cubic-bezier(0.4, 0, 0.2, 1)";
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0) scale(1)";
          }, index * 200);
          cardObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  cardObserver.observe(card);
});

// ==================== LETTER REVEAL ====================
const letterText = document.getElementById("letterText");
const revealLetterBtn = document.getElementById("revealLetterBtn");

if (revealLetterBtn && letterText) {
  revealLetterBtn.addEventListener("click", () => {
    letterText.classList.add("revealed");
    revealLetterBtn.classList.add("hidden");

    // Big heart burst on reveal
    createHeartBurst(15);

    // Sparkle effect
    setTimeout(() => {
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          const x = Math.random() * window.innerWidth;
          const y = Math.random() * window.innerHeight;
          createSparkle(x, y);
        }, i * 100);
      }
    }, 500);
  });
}

// ==================== SURPRISE BOXES ====================
const surpriseButtons = document.querySelectorAll(".surprise-btn");

surpriseButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const surpriseType = btn.dataset.surprise;
    let surpriseContent;

    if (surpriseType === "box") {
      surpriseContent = document.getElementById("surpriseBox");
    } else if (surpriseType === "reasons") {
      surpriseContent = document.getElementById("surpriseReasons");
    } else if (surpriseType === "playlist") {
      surpriseContent = document.getElementById("surprisePlaylist");
    }

    if (surpriseContent) {
      const isRevealed = surpriseContent.classList.contains("revealed");

      if (isRevealed) {
        surpriseContent.classList.remove("revealed");
        btn.textContent = btn.textContent
          .replace("Hide", "Open")
          .replace("See", "Discover");
      } else {
        surpriseContent.classList.add("revealed");
        if (surpriseType === "box") {
          btn.textContent = "Hide the Box";
        } else if (surpriseType === "reasons") {
          btn.textContent = "Hide Reasons";
        } else if (surpriseType === "playlist") {
          btn.textContent = "Hide Playlist";
        }

        // Heart and sparkle burst
        createHeartBurst(8);
        createSparklesBurstAtButton(btn);
      }
    }
  });
});

// ==================== ENVELOPE INTERACTION ====================
const envelope = document.getElementById("envelope");
const envelopeLetter = document.getElementById("envelopeLetter");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");

if (openEnvelopeBtn && envelope && envelopeLetter) {
  openEnvelopeBtn.addEventListener("click", () => {
    const isOpen = envelope.classList.contains("open");

    if (isOpen) {
      envelope.classList.remove("open");
      envelopeLetter.classList.remove("revealed");
      openEnvelopeBtn.textContent = "Open My Heart";
    } else {
      envelope.classList.add("open");

      setTimeout(() => {
        envelopeLetter.classList.add("revealed");
        openEnvelopeBtn.textContent = "Close Envelope";

        // MASSIVE heart and sparkle burst for proposal reveal!
        createHeartBurst(30);

        // Continuous sparkles for 3 seconds
        const sparkleInterval = setInterval(() => {
          for (let i = 0; i < 3; i++) {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            createSparkle(x, y);
          }
        }, 100);

        setTimeout(() => {
          clearInterval(sparkleInterval);
        }, 3000);
      }, 900);
    }
  });
}

// ==================== HEART BURST EFFECT ====================
function createHeartBurst(count) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.textContent =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

      // Random position spread across screen
      heart.style.left = 30 + Math.random() * 40 + "%";
      heart.style.animationDuration = 4 + Math.random() * 4 + "s";

      heartsContainer.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 10000);
    }, i * 80);
  }
}

// ==================== SPARKLE BURST ====================
function createSparklesBurst(element) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  const rect = element.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 100 + Math.random() * 100;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;
      createSparkle(x, y);
    }, i * 50);
  }
}

function createSparklesBurstAtButton(button) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  const rect = button.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const x = centerX + (Math.random() - 0.5) * 200;
      const y = centerY + (Math.random() - 0.5) * 200;
      createSparkle(x, y);
    }, i * 80);
  }
}

// ==================== FINAL BUTTONS & MODAL ====================
const modal = document.getElementById("modal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");
const btnYes = document.getElementById("btnYes");
const btnTalk = document.getElementById("btnTalk");

function showModal(icon, title, text) {
  modalIcon.textContent = icon;
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add("active");

  // EPIC celebration!
  createHeartBurst(40);

  // Continuous sparkles
  let sparkleCount = 0;
  const celebrationInterval = setInterval(() => {
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      createSparkle(x, y);
    }
    sparkleCount++;
    if (sparkleCount > 30) {
      clearInterval(celebrationInterval);
    }
  }, 100);
}

function closeModal() {
  modal.classList.remove("active");
}

if (btnYes) {
  btnYes.addEventListener("click", () => {
    showModal(
      "🎉",
      "My Heart Just Did a Backflip!",
      "Seriously, I'm over the moon right now! I can't wait to plan something special for us. This is going to be amazing! Thank you for saying yes, Samii. You just made my entire year! 💕✨",
    );
  });
}

if (btnTalk) {
  btnTalk.addEventListener("click", () => {
    showModal(
      "💭",
      "I'm All Ears!",
      "Take all the time you need! I completely understand if you want to talk things through first. Whatever you're comfortable with, I'm here. And hey, the fact that you're even considering it means the world to me. Let's chat whenever you're ready! 😊",
    );
  });
}

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}

// Close modal on outside click
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// Close modal on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

// ==================== FEATURED PHOTO ANIMATION ====================
const featuredPhoto = document.querySelector(".featured-photo-frame");

if (featuredPhoto) {
  const featuredObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            featuredPhoto.style.transform = "translateY(0) scale(1)";
            featuredPhoto.style.opacity = "1";

            // Sparkle burst around photo
            createSparklesBurst(featuredPhoto);
          }, 300);
          featuredObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.3,
    },
  );

  featuredPhoto.style.transform = "translateY(60px) scale(0.9)";
  featuredPhoto.style.opacity = "0";
  featuredPhoto.style.transition = "all 1.2s cubic-bezier(0.4, 0, 0.2, 1)";

  featuredObserver.observe(featuredPhoto);
}

// ==================== PARALLAX EFFECT FOR HERO ====================
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
  if (hero) {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.4;
    hero.style.transform = `translateY(${parallax}px)`;
  }
});

// ==================== GALLERY IMAGE HOVER EFFECT ====================
const galleryCards = document.querySelectorAll(".gallery-card");

galleryCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    const img = card.querySelector(".gallery-image");
    if (img) {
      img.style.filter = "brightness(1.15) saturate(1.3) contrast(1.05)";
    }

    // Create sparkles on hover
    createSparklesBurstAtButton(card);
  });

  card.addEventListener("mouseleave", () => {
    const img = card.querySelector(".gallery-image");
    if (img) {
      img.style.filter = "brightness(1) saturate(1) contrast(1)";
    }
  });
});

// ==================== CURSOR TRAIL SPARKLES ====================
let lastSparkleTime = 0;

document.addEventListener("mousemove", (e) => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReducedMotion) return;

  const now = Date.now();
  if (now - lastSparkleTime > 300) {
    if (Math.random() > 0.7) {
      // Only 30% chance for subtlety
      createSparkle(e.clientX, e.clientY);
    }
    lastSparkleTime = now;
  }
});

// ==================== SCROLL PROGRESS ====================
function updateScrollProgress() {
  const winScroll =
    document.body.scrollTop || document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;

  // You can add a progress bar if desired
}

window.addEventListener("scroll", updateScrollProgress);

// ==================== LAZY LOADING IMAGES ====================
const images = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.style.opacity = "0";
        img.style.transition = "opacity 0.8s ease";

        // Fade in image
        setTimeout(() => {
          img.style.opacity = "1";
        }, 100);

        imageObserver.unobserve(img);
      }
    });
  },
  {
    threshold: 0.1,
  },
);

images.forEach((img) => {
  imageObserver.observe(img);
});

// ==================== SURPRISE BOX STAGGER ANIMATION ====================
const surpriseBoxes = document.querySelectorAll(".surprise-box");

const surpriseObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, index * 180);
        surpriseObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  },
);

surpriseBoxes.forEach((box) => {
  box.style.opacity = "0";
  box.style.transform = "translateY(40px)";
  box.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
  surpriseObserver.observe(box);
});

// ==================== INITIALIZE ON PAGE LOAD ====================
document.addEventListener("DOMContentLoaded", () => {
  // Start generating hearts and sparkles
  generateHearts();
  generateRandomSparkles();

  // Initial scroll progress
  updateScrollProgress();

  // Add smooth fade-in to body
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.8s ease";
    document.body.style.opacity = "1";
  }, 100);

  // Welcome sparkle burst
  setTimeout(() => {
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        createSparkle(x, y);
      }, i * 100);
    }
  }, 500);

  console.log("💕 Website loaded with love for Samii 💕");
  console.log(
    "%c✨ Every detail crafted with care ✨",
    "font-size: 16px; color: #FF7AA2;",
  );
});

// ==================== RESPONSIVE ENVELOPE SIZE ====================
function adjustEnvelopeSize() {
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  if (envelopeWrapper && window.innerWidth < 500) {
    const envelope = document.getElementById("envelope");
    if (envelope) {
      envelope.style.transform = "scale(0.85)";
    }
  }
}

window.addEventListener("resize", adjustEnvelopeSize);
adjustEnvelopeSize();

// ==================== EASTER EGG: KONAMI CODE ====================
let konamiCode = [];
const konamiSequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

document.addEventListener("keydown", (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-10);

  if (konamiCode.join("") === konamiSequence.join("")) {
    showModal(
      "🎮",
      "You Found the Secret!",
      "Wow, you actually tried the Konami Code! You're as amazing as I thought. Here's a secret: every single word on this page is true. You really are that special to me. 💖",
    );
    createHeartBurst(60);
  }
});

// ==================== BUTTON INTERACTION EFFECTS ====================
const allButtons = document.querySelectorAll("button, .btn");

allButtons.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    const x = e.clientX;
    const y = e.clientY;

    // Sparkle burst on click
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        createSparkle(
          x + (Math.random() - 0.5) * 100,
          y + (Math.random() - 0.5) * 100,
        );
      }, i * 50);
    }
  });
});

// ==================== PERFORMANCE: DEBOUNCE SCROLL EVENTS ====================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debounce to scroll-heavy functions
const debouncedScrollProgress = debounce(updateScrollProgress, 15);
window.removeEventListener("scroll", updateScrollProgress);
window.addEventListener("scroll", debouncedScrollProgress);

// ==================== ACCESSIBILITY: FOCUS VISIBLE ====================
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-nav");
  }
});

document.addEventListener("mousedown", () => {
  document.body.classList.remove("keyboard-nav");
});

// ==================== FINAL TOUCH: CONSOLE MESSAGE ====================
console.log(
  "%c💕 Made with infinite love for Samii 💕",
  "font-size: 24px; color: #FF5C8A; font-weight: bold; text-shadow: 0 0 10px rgba(255, 92, 138, 0.5);",
);
console.log(
  "%c✨ Every line of code here was written thinking about you ✨",
  "font-size: 16px; color: #FBD1DC;",
);
console.log(
  "%c🌹 You deserve all the beauty in the world 🌹",
  "font-size: 16px; color: #FF7AA2;",
);
console.log(
  "%c💖 May this bring a smile to your beautiful face 💖",
  "font-size: 14px; color: #FF7AA2;",
);
