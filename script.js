const envelope = document.getElementById("envelope");
const seal = document.querySelector(".seal");
const card = document.getElementById("card");
const cardInner = document.querySelector(".card-inner");
const pocket = document.querySelector(".pocket");
const flipHint = document.getElementById("flipHint");

let opened = false;

envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  // fade seal
  gsap.to(seal, {
    opacity: 0,
    scale: 0.9,
    duration: 0.5,
    ease: "power2.out"
  });

  // slide card out (matches Greenvelope)
  gsap.to(card, {
    y: -520,
    x: 120,
    duration: 1,
    ease: "elastic.out(1,0.5)",
    boxShadow: "0 35px 80px rgba(0,0,0,0.25)",
    onComplete: () => {
      pocket.style.overflow = "visible";
      flipHint.style.opacity = "1";
    }
  });
});

// flip card front/back
card.addEventListener("click", (e) => {
  e.stopPropagation();
  cardInner.style.transform =
    cardInner.style.transform === "rotateY(180deg)"
      ? "rotateY(0deg)"
      : "rotateY(180deg)";
  flipHint.style.opacity = "0";
});