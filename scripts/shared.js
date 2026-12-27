console.log("JS loaded");

const lenis = new Lenis();

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

gsap.fromTo(
  ".marquee-vertical-track",
  {
    y: 0,
  },
  {
    y: "-100%",
    duration: 5,
    ease: "none",
    repeat: -1,
  },
);

ScrollTrigger.config({ ignoreMobileResize: true });

document
  .querySelectorAll(".navbar-modal-panel1 > *")
  .forEach((child, index) => {
    child.style.marginLeft = `${(index + 1) * 100}px`;
  });

const menu = document.querySelector(".navbar-modal");
const menuToggle = document.querySelector("#navbar-btn");

gsap.set(menu, {
  display: "none",
  opacity: 0,
  yPercent: -100,
  transformOrigin: "top right",
});

const menuTimeline = gsap.timeline({
  paused: true,
  reversed: true,
  onReverseComplete: () => {
    gsap.set(menu, { display: "none" });
  },
});

menuTimeline.set(menu, { display: "grid" }).to(menu, {
  opacity: 1,
  yPercent: 0,
  rotation: 0,
  duration: 1,
  ease: "expo.out",
});

menuToggle.addEventListener("click", () => {
  if (menuTimeline.reversed()) {
    menuTimeline.play();
  } else {
    menuTimeline.reverse();
  }
});

function closeMenu() {
  if (!menuTimeline.reversed()) {
    menuTimeline.reverse();
  }
}

const navbarHeight = document.querySelector(".navbar").offsetHeight;

gsap.set(".sect", {
  paddingTop: "calc(" + navbarHeight + "px + 2rem)",
});

let pending = null;

function scrollToPending() {
  if (pending !== null) lenis.scrollTo(pending);
  pending = null;
}

function goto(section) {
  const target = document.getElementById(section);
  if (!target) return;

  pending = target;
  if (section === "hero") {
    pending = 0;
  } else if (section === "works") {
    const st = worksTimeline.scrollTrigger;
    pending =
      st.start + (st.end - st.start) * (revealTime / worksTimeline.duration());
  } else if (section === "about") {
    pending = aboutTimeline.scrollTrigger.start;
  }

  if (menuTimeline.progress() === 0) {
    scrollToPending();
  } else {
    closeMenu();
  }
}

menuTimeline.eventCallback("onReverseComplete", () => {
  gsap.set(menu, { display: "none" });
  scrollToPending();
});

const modal = document.querySelector(".navbar-modal");

document.querySelectorAll(".wave-text").forEach((text) => {
  const split = SplitText.create(text, {
    type: "chars",
    charsClass: "char",
  });

  gsap.to(split.chars, {
    scaleX: 1.2,
    duration: 2,
    stagger: {
      each: 0.12,
      repeat: -1,
      yoyo: true,
    },
    ease: "sine.inOut",
  });
});

addEventListener("pagereveal", (e) => {
  const a = window.navigation?.activation;
  if (!e.viewTransition || !a?.from || !a.entry) return;
  if (a.navigationType === "traverse" && a.entry.index < a.from.index) {
    e.viewTransition.types.add("back");
  }
});
