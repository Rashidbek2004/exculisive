const min = document.querySelector(".btnMin");
const btnPlus = document.querySelector(".btnPlus");
const num = document.querySelector(".number");

const img1 = document.querySelector(".image");
const image1 = document.querySelector(".main");
const rasm = document.querySelector(".rasm");
const foto = document.querySelector(".foto");
const rasmlar = document.querySelector(".rasmlar");

rasmlar.addEventListener("click", () => {
  image1.setAttribute("src", rasmlar.getAttribute("src"));
});

foto.addEventListener("click", () => {
  image1.setAttribute("src", foto.getAttribute("src"));
});

rasm.addEventListener("click", () => {
  image1.setAttribute("src", rasm.getAttribute("src"));
});

img1.addEventListener("click", () => {
  image1.setAttribute("src", img1.getAttribute("src"));
});

let raqam = 1;
num.textContent = raqam;

btnPlus.addEventListener("click", () => {
  raqam++;
  num.textContent = raqam;
});

min.addEventListener("click", () => {
  {
    if (raqam>= 2) raqam--;
    num.textContent = raqam;
  }
});
