gsap.registerPlugin(ScrollTrigger);

/* ---------- Katakana rain ---------- */
(() => {
  const canvas = document.getElementById("rain");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const glyphs = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789◆◇※".split("");
  let cols, drops, fontSize;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    fontSize = 16;
    cols = Math.floor(canvas.width / fontSize);
    drops = Array(cols).fill(0).map(() => Math.random() * -50);
  }
  resize();
  window.addEventListener("resize", resize);

  function frame() {
    ctx.fillStyle = "rgba(7, 3, 12, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px "Share Tech Mono", monospace`;

    for (let i = 0; i < cols; i++) {
      const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      // head brighter
      ctx.fillStyle = Math.random() < 0.03 ? "#ff2a9d" : "#00f0ff";
      ctx.fillText(ch, x, y);

      if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 1;
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

/* ---------- Clock ---------- */
(() => {
  const el = document.getElementById("clock");
  if (!el) return;
  const tick = () => {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  };
  tick();
  setInterval(tick, 1000);
})();

/* ---------- Hero intro ---------- */
gsap.from(".hero__tagline, .hero__sub, .hero__actions", {
  y: 20,
  opacity: 0,
  duration: 0.9,
  stagger: 0.15,
  ease: "power3.out",
  delay: 0.4,
});

gsap.from(".hero__title", {
  y: 40,
  opacity: 0,
  scale: 0.96,
  duration: 1.2,
  ease: "expo.out",
  delay: 0.2,
});

gsap.from(".hero__jp-big", { opacity: 0, x: -40, duration: 1.4, ease: "power3.out", delay: 0.8 });
gsap.from(".hero__side > *", { opacity: 0, x: 40, duration: 1, stagger: 0.12, ease: "power3.out", delay: 1.0 });
gsap.from(".hero__strip > *", { opacity: 0, y: 10, duration: 0.6, stagger: 0.08, ease: "power2.out", delay: 1.4 });

/* ---------- Reveal on scroll ---------- */
document.querySelectorAll("[data-reveal]").forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
  });
});

/* ---------- Occasional glitch burst on title ---------- */
(() => {
  const title = document.querySelector(".hero__title");
  if (!title) return;
  setInterval(() => {
    if (Math.random() > 0.7) {
      title.style.filter = "hue-rotate(40deg) contrast(1.3)";
      setTimeout(() => { title.style.filter = ""; }, 120);
    }
  }, 2400);
})();

/* ---------- Drink hover glitch ---------- */
document.querySelectorAll(".drink h3").forEach((h) => {
  const orig = h.textContent;
  h.parentElement.parentElement.addEventListener("mouseenter", () => {
    let i = 0;
    const letters = orig.split("");
    const noise = "#@&%*+=/?<>█▓▒░";
    const id = setInterval(() => {
      h.textContent = letters.map((ch, idx) => idx < i ? ch : (ch === " " ? " " : noise[Math.floor(Math.random() * noise.length)])).join("");
      i++;
      if (i > letters.length) { clearInterval(id); h.textContent = orig; }
    }, 30);
  });
});

/* ---------- Subtle parallax on JP side title ---------- */
gsap.to(".hero__jp-big", {
  y: -80,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});

/* ---------- Section title flicker on enter ---------- */
document.querySelectorAll(".h2").forEach((h) => {
  ScrollTrigger.create({
    trigger: h,
    start: "top 80%",
    once: true,
    onEnter: () => {
      gsap.fromTo(h, { opacity: 0.2 }, {
        opacity: 1,
        duration: 0.5,
        ease: "steps(6)",
      });
    },
  });
});
