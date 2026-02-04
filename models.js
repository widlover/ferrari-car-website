/* ================= SLIDER ================= */
const slide = document.querySelector('.slide');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

next.addEventListener('click', () => {
  slide.appendChild(slide.firstElementChild);
});

prev.addEventListener('click', () => {
  slide.prepend(slide.lastElementChild);
});

/* ================= 360 CAR ROTATE ================= */
/* ===== 360 CAR ROTATION (FIXED FOR YOUR FOLDERS) ===== */

const carImg = document.getElementById("carImage");

/* 🔹 LIST ALL IMAGES MANUALLY (important) */
const frames = [
  "images/car/img1.png",
  "images/car/img2.png",
  "images/car/img3.png",
  "images/car/img4.png",
  "images/car/img5.png",
  "images/car/img6.png",
  "images/car/img7.png",
  "images/car/img8.png"
];

let current = 0;
let isDragging = false;
let startX = 0;

/* 🔹 PRELOAD IMAGES */
frames.forEach(src => {
  const img = new Image();
  img.src = src;
});

/* 🔹 AUTO ROTATE (slow & smooth) */
setInterval(() => {
  if (!isDragging) {
    current = (current + 1) % frames.length;
    carImg.src = frames[current];
  }
}, 500);

/* 🔹 DRAG START */
carImg.addEventListener("mousedown", (e) => {
  isDragging = true;
  startX = e.clientX;
});

/* 🔹 DRAG END */
window.addEventListener("mouseup", () => {
  isDragging = false;
});

/* 🔹 DRAG MOVE */
window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  const diff = e.clientX - startX;

  if (Math.abs(diff) > 40) {
    current += diff > 0 ? 1 : -1;

    if (current < 0) current = frames.length - 1;
    if (current >= frames.length) current = 0;

    carImg.src = frames[current];
    startX = e.clientX;
  }
});
    

    //    FEEDBACK //
    document.querySelector('.feedback-form').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("Thank you for your feedback!");
  this.reset();
});


// const carImg = document.getElementById("carImage");

// let frame = 1;
// const totalFrames = 8; // img1.png → img8.png
// let isDragging = false;
// let startX = 0;

// /* AUTO ROTATE */
// setInterval(() => {
//   if (!isDragging) {
//     frame++;
//     if (frame > totalFrames) frame = 1;
//     carImg.src = `images/car/img${frame}.png`;
//   }
// }, 400);

// /* DRAG ROTATE */
// carImg.addEventListener("mousedown", (e) => {
//   isDragging = true;
//   startX = e.clientX;
// });

// window.addEventListener("mouseup", () => {
//   isDragging = false;
// });

// window.addEventListener("mousemove", (e) => {
//   if (!isDragging) return;

//   const move = e.clientX - startX;

//   if (Math.abs(move) > 50) {
//     frame += move > 0 ? 1 : -1;

//     if (frame > totalFrames) frame = 1;
//     if (frame < 1) frame = totalFrames;

//     carImg.src = `images/car/img${frame}.png`;
//     startX = e.clientX;
//   }
// });





// let nextDom = document.getElementById('next');
// let prevDom = document.getElementById('prev');
// let carouselDom = document.querySelector('.carousel');
// let listItemDom = document.querySelector('.carousel.list');
// let thumbnailDom = document.querySelector('.carousel .thumbnail')


// nextDom.onclick = function(){
//     showSlider('next');
// }
// prevDom.onclick = function(){
//     showSlider('prev');
// }
// let timeRunning = 3000;
// let timeAutoNext = 7000;
// let runTimeOut;
// let runAutoRun;
// function showSlider(type){
//     let itemSlider = document.querySelectorAll('.carousel .list .tem')
//     let itemThumbnail = document.querySelectorAll('.carousel .thumbnail .item')
// }

// if(type === 'next'){
//     listItemDom.appendChild(itemSlider[0]);
//     thumbnailDom.appendChild(itemThumbnail[0]);
//     carouselDom.classList.add('next');
// }else{
//     let positionLastItem = itemSlider.length -1;
//     listItemDom.prepend(itemSlider[positionLastItem]);
//     thumbnailDom.prepend(itemThumbnail[positionLastItem]);
//     carouselDom.classList.add('prev');
// }


// clearTimeout(runTimeOut);
// runTimeOut = setTimeout (() => {
//     carouselDom.classList.remove('next');
//     carouselDom.classList.remove('prev');
// }, timeRunning);

// clearTimeout(runAutoRun);
// runTimeOut = setTimeout(()=>{
//     nextDom.click();
// }, timeAutoNext);
