const cards = document.querySelectorAll(".card");
let current = 0;

function show(n) {
  current = n % cards.length;
  cards.forEach((card, i) => {
    let step = (i - current + 5) % 5;   // 0..4
    if (step > 2) step -= 5;            // -2..2
    card.style.transform = `rotate(${step * 28}deg)`;
    card.style.zIndex = 3 - Math.abs(step);
  });
  document.getElementById("name").textContent = cards[current].title;
}

cards.forEach((card, i) => card.onclick = () => show(i));
show(0);
setInterval(() => show(current + 1), 2500);