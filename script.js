const quotes = [
  "Believe in yourself!",
  "Small steps every day.",
  "You can do hard things.",
  "Your future is created by what you do today.",
  "Success starts with discipline.",
  "Stay positive, work hard, make it happen.",
  "Dream it. Believe it. Build it.",
  "Push yourself. No one is going to do it for you.",
  "Great things take time."
];

const btn = document.getElementById("quote-btn");
const output = document.getElementById("quote");

btn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  output.textContent = quotes[randomIndex];
  output.classList.add("fade");

  setTimeout(() => {
    output.classList.remove("fade");
  }, 700);
});
