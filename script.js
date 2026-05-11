const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;

/* OPEN LIGHTBOX */
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

/* CLOSE */
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

/* NEXT */
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  lightboxImg.src = images[currentIndex].src;
});

/* PREV */
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  lightboxImg.src = images[currentIndex].src;
});

/* FILTER */
function filterImages(category){
  images.forEach(img => {
    if(category === "all" || img.classList.contains(category)){
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}