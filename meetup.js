gsap.registerPlugin(ScrollTrigger);

// Hero title reveal
gsap.from(".hero__top > *", {
  y: -20,
  opacity: 0,
  duration: 0.8,
  stagger: 0.08,
  ease: "power2.out",
  delay: 0.2,
});

gsap.from(".hero__word", {
  y: "105%",
  duration: 1.1,
  ease: "expo.out",
  stagger: 0.12,
  delay: 0.4,
});

gsap.from(".hero__sub, .hero__foot", {
  y: 30,
  opacity: 0,
  duration: 0.9,
  stagger: 0.12,
  ease: "power3.out",
  delay: 1.1,
});

// Ticket counter animation
const counter = document.getElementById("ticket-count");
const countObj = { v: 420 };
gsap.to(countObj, {
  v: 187,
  duration: 3.2,
  ease: "power2.out",
  delay: 1.4,
  onUpdate: () => {
    counter.textContent = Math.round(countObj.v).toString().padStart(3, "0");
  },
});

// Generic reveal
document.querySelectorAll("[data-reveal]").forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 88%",
      toggleActions: "play none none reverse",
    },
  });
});

// Parallax on outline word
gsap.to(".hero__word--outline", {
  x: -80,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});

// Hero title scale on scroll
gsap.to(".hero__title", {
  scale: 0.9,
  opacity: 0.6,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom 60%",
    scrub: true,
  },
});

// Speaker cards — mouse-tilt
document.querySelectorAll(".speaker").forEach((card) => {
  const face = card.querySelector(".speaker__face");
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(face, {
      x: x * 20,
      y: y * 10,
      rotate: x * 10,
      duration: 0.4,
      ease: "power2.out",
    });
  });
  card.addEventListener("mouseleave", () => {
    gsap.to(face, { x: 0, y: 0, rotate: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  });
});

// Video fallback — if video fails, keep CSS fallback
const video = document.querySelector(".hero__video video");
if (video) {
  video.addEventListener("error", () => {
    video.style.display = "none";
  });
  // Also hide if metadata never loads
  setTimeout(() => {
    if (video.readyState === 0) video.style.display = "none";
  }, 4000);
}
