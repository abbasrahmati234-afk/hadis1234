const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((el) => observer.observe(el));

const glow = document.getElementById("cursorGlow");

window.addEventListener("pointermove", (event) => {
  if (!glow) return;
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";
});

function makeHeart(x, y, size = 20) {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.35 ? "🤍" : "🩷";
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.style.fontSize = `${size}px`;
  heart.style.transform = `rotate(${Math.random() * 18 - 9}deg)`;

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 3000);
}

document.getElementById("heartButton")?.addEventListener("click", (event) => {
  const rect = event.currentTarget.getBoundingClientRect();

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      makeHeart(
        rect.left + rect.width / 2 + (Math.random() * 100 - 50),
        rect.top + 16 + Math.random() * 30,
        16 + Math.random() * 15
      );
    }, i * 70);
  }
});

const forgiveButton = document.getElementById("forgiveButton");
const hiddenMessage = document.getElementById("hiddenMessage");

forgiveButton?.addEventListener("click", () => {
  hiddenMessage?.classList.add("show");

  const rect = forgiveButton.getBoundingClientRect();
  for (let i = 0; i < 22; i++) {
    setTimeout(() => {
      makeHeart(
        rect.left + rect.width / 2 + (Math.random() * 160 - 80),
        rect.top + rect.height / 2 + (Math.random() * 70 - 35),
        16 + Math.random() * 20
      );
    }, i * 45);
  }
});


// Extra ambient micro-interactions
const ambientSparks = document.querySelectorAll(".spark");

ambientSparks.forEach((spark, index) => {
  spark.animate(
    [
      { transform: "translate3d(0,0,0) rotate(0deg)" },
      { transform: `translate3d(${index % 2 ? -8 : 8}px,-10px,0) rotate(16deg)` },
      { transform: "translate3d(0,0,0) rotate(0deg)" }
    ],
    {
      duration: 7000 + index * 900,
      iterations: Infinity,
      easing: "ease-in-out"
    }
  );
});
