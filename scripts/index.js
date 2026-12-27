gsap.registerPlugin(ScrollTrigger, SplitText);

const navbar = gsap.timeline({
  scrollTrigger: {
    trigger: ".bg-hero",
    start: "top top",
    end: "bottom top",
    scrub: 1,
  },
});

navbar.to(".navbar", {
  padding: "1rem",
  top: 0,
  ease: "none",
});

navbar.to(
  "#navbar-title",
  {
    fontSize: "calc(14px + 2vh)",
    ease: "none",
  },
  "<",
);

navbar.eventCallback("onComplete", () => {
  const navbarHeight = document.querySelector(".navbar").offsetHeight;
  gsap.set(".sect", { paddingTop: navbarHeight });
});

const split = SplitText.create("#about-text", {
  type: "words",
});

const aboutTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".about",
    start: "top top",
    end: () => (window.innerWidth <= 768 ? "+=120%" : "+=200%"),
    scrub: 1,
    pin: true,
  },
});

aboutTimeline.to(split.words, {
  color: "#fff",
  stagger: 0.1,
  ease: "none",
});

aboutTimeline.to(
  ".about",
  {
    backgroundColor: "#038fda",
    ease: "none",
  },
  "<",
);

const worksSection = document.querySelector(".works");
const worksSquare = document.querySelector(".works-square");

const worksTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".works",
    start: "top top",
    end: () => (window.innerWidth <= 768 ? "+=180%" : "+=300%"),
    scrub: 1,
    pin: true,
    invalidateOnRefresh: true,
  },
});

worksTimeline
  .to(worksSquare, {
    left: "50%",
    top: "50%",
    xPercent: -50,
    yPercent: -50,
    rotation: 180,
    ease: "none",
  })
  .to(worksSquare, {
    scale: () =>
      (Math.hypot(window.innerWidth, window.innerHeight) / 100) * 1.5,
    rotation: 360,
    ease: "none",
  })
  .to(
    ".works",
    { backgroundColor: "var(--accent-color)", duration: 0.1 },
    "-=0.2",
  )
  .to(".works-content", { autoAlpha: 1, duration: 0.3 });

const revealTime = worksTimeline.duration();

worksTimeline.to({}, { duration: 0.5 });

const hoverImage = document.querySelector(".works-hover-image");
const images = gsap.utils.toArray(".works-hover-image img");
const cards = gsap.utils.toArray(".works-card");
const cardLinks = ["/works/shadow", "/#contact"];

gsap.set(hoverImage, {
  autoAlpha: 0,
  scale: 0.8,
  xPercent: -50,
  yPercent: -50,
});
gsap.set(images, { autoAlpha: 0 });

const moveX = gsap.quickTo(hoverImage, "x", { duration: 0.4, ease: "power3" });
const moveY = gsap.quickTo(hoverImage, "y", { duration: 0.4, ease: "power3" });

let activeTitle = null;
let revealTween = null;
let pointerX = 0;
let pointerY = 0;

function animationDone() {
  return worksTimeline.time() >= revealTime - 0.001;
}

function showHover(title, index) {
  if (activeTitle === title || !animationDone()) return;
  hideHover(true);
  activeTitle = title;

  moveX(pointerX, pointerX);
  moveY(pointerY, pointerY);

  gsap.killTweensOf(images);
  gsap.set(images, { autoAlpha: 0 });
  gsap.set(images[index], { autoAlpha: 1 });

  revealTween?.kill();
  revealTween = gsap.to(hoverImage, {
    autoAlpha: 1,
    scale: 1,
    rotate: 0,
    duration: 0.35,
    ease: "power3.out",
  });

  gsap.to(title, { skewX: -12, opacity: 0.6, duration: 0.2, overwrite: true });
}

function hideHover(instant = false) {
  const duration = instant ? 0 : 0.3;

  revealTween?.kill();
  revealTween = gsap.to(hoverImage, {
    autoAlpha: 0,
    scale: 0.8,
    rotate: 10,
    duration,
    ease: "power2.out",
  });

  if (activeTitle) {
    gsap.to(activeTitle, { skewX: 0, opacity: 1, duration, overwrite: true });
    activeTitle = null;
  }
}

cards.forEach((card, index) => {
  const title = card.querySelector("h1");

  card.addEventListener("click", () => window.open(cardLinks[index], '_self'));

  title.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    pointerX = e.clientX;
    pointerY = e.clientY;
    showHover(title, index);
    if (activeTitle === title) {
      moveX(pointerX);
      moveY(pointerY);
    }
  });

  title.addEventListener("pointerleave", () => hideHover());
});

worksSection.addEventListener("mouseleave", () => hideHover(true));

window.addEventListener(
  "scroll",
  () => {
    if (!activeTitle) return;
    const under = document.elementFromPoint(pointerX, pointerY);
    if (!animationDone() || !activeTitle.contains(under)) hideHover(true);
  },
  { passive: true },
);
document.querySelectorAll(".copy-btn").forEach((btn) => {
  const label = btn.querySelector(".copy-label");
  const originalText = label.textContent;
  let resetTimer;

  btn.addEventListener("click", async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(btn.dataset.username);
      label.textContent = "Copied!";
    } catch {
      label.textContent = `Copy failed: ${btn.dataset.username}`;
    }
    resetTimer = setTimeout(() => (label.textContent = originalText), 2000);
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const footer = document.querySelector(".footer");
const contact = document.querySelector(".contact");

function sizeContact() {
  contact.style.minHeight = `${window.innerHeight - footer.offsetHeight}px`;
  ScrollTrigger.refresh();
}

sizeContact();

let lastWidth = window.innerWidth;
window.addEventListener("resize", () => {
  if (window.innerWidth === lastWidth) return;
  lastWidth = window.innerWidth;
  sizeContact();
});

document.fonts.ready.then(sizeContact);

ScrollTrigger.addEventListener("scrollEnd", () => {
  const st = worksTimeline.scrollTrigger;
  if (!st.isActive) return;

  const revealAt = revealTime / worksTimeline.duration();
  const revealed = st.progress >= revealAt;
  const nearlyThere = st.direction === 1 && st.progress > 0.6;

  if ((revealed || nearlyThere) && st.progress < 0.995) {
    lenis.scrollTo(st.end - 1, { duration: 0.6 });
  }
});

ScrollTrigger.refresh();

