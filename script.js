const texts = [
  "Science is a way of thinking much more than it is a body of knowledge. – Carl Sagan",
  "Research is creating new knowledge. – Neil Armstrong",
  "If we knew what it was we were doing, it would not be called research, would it? – Albert Einstein",
  "The unexamined life is not worth living. – Socrates",
  "Happiness depends upon ourselves. – Aristotle",
  "I think, therefore I am. – René Descartes",
  "Knowledge is power. – Francis Bacon",
  "Education is the most powerful weapon which you can use to change the world. – Nelson Mandela",
  "Do not go where the path may lead, go instead where there is no path and leave a trail. – Ralph Waldo Emerson",
  "Life must be understood backward. But it must be lived forward. – Søren Kierkegaard"
];

let index = 0;
const display = document.getElementById("text-display");
let lastScroll = 0;
const scrollThreshold = 10;

function changeText() {
  index = (index + 1) % texts.length;
  display.textContent = texts[index];
}

setInterval(changeText, 15000);
document.body.addEventListener("click", changeText);
window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  if (currentScroll - lastScroll > scrollThreshold) {
    changeText();
    lastScroll = currentScroll;
  }
});
const boxes = document.querySelectorAll('[class^="box"]');
boxes.forEach(box => {
  box.addEventListener('click', () => {
    box.classList.toggle('active');
  });
});
const allDetails = document.querySelectorAll('.box1 details');

allDetails.forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) {
      allDetails.forEach(d => {
        if (d !== detail) d.open = false;
      });
    }
  });
});
const header = document.querySelector('.box1');
const image = document.querySelector('.booksimg2');

header.addEventListener('click', () => {
  image.classList.toggle('hidden');
});