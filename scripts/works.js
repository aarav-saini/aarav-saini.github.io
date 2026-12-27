gsap.registerPlugin(ScrollTrigger);

function initMarquee() {
  const track = document.querySelector(".marquee-track");
  const content = document.querySelector(".marquee-content");

  if (!track || !content) return;

  gsap.killTweensOf(track);

  while (track.scrollWidth < window.innerWidth * 2) {
    const clone = content.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.insertBefore(clone, track.lastElementChild);
  }

  const distance = track.scrollWidth / 2;

  gsap.set(track, { x: 0 });

  gsap.to(track, {
    x: -distance,
    duration: 15,
    ease: "none",
    repeat: -1,
  });
}

initMarquee();
window.addEventListener("resize", initMarquee);

gsap.fromTo(
  ".marquee-container",
  {
    filter: "blur(10px)",
  },
  {
    filter: "blur(0px)",
    ease: "none",
    scrollTrigger: {
      trigger: ".marquee-container",
      start: "top 120%",
      end: "max",
      scrub: true,
      invalidateOnRefresh: true,
    },
  },
);

gsap.fromTo(
  ".marquee-container",
  {
    rotationZ: 0,
    transformOrigin: "left center",
  },
  {
    rotationZ: -5,
    ease: "none",
    scrollTrigger: {
      trigger: ".marquee-container",
      start: "top 80%",
      end: "max",
      scrub: true,
      invalidateOnRefresh: true,
    },
  },
);