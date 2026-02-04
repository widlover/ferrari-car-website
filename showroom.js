/* =====================================
   GLOBAL HELPERS
===================================== */

// Go to models page
function goToModels() {
  window.location.href = "models.html";
}

/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* =====================================
   LUXURY INTERIOR → VIDEO MODAL
===================================== */

const luxuryBox = document.getElementById("luxuryVideoBox");

if (luxuryBox) {
  luxuryBox.addEventListener("click", () => {
    openLuxuryVideo();
  });
}

function openLuxuryVideo() {
  // create overlay
  const overlay = document.createElement("div");
  overlay.className = "model-preview active";

  overlay.innerHTML = `
    <button class="close-btn">← Back</button>

    <video 
      src="video/vedio2.mp4"
      autoplay
      controls
      style="
        max-width:80%;
        max-height:80%;
        border-radius:20px;
        box-shadow:0 40px 80px rgba(0,0,0,0.8);
      ">
    </video>
  `;

  document.body.appendChild(overlay);

  // close logic
  overlay.querySelector(".close-btn").onclick = () => {
    overlay.remove();
  };

  // esc key support
  document.addEventListener("keydown", function escClose(e) {
    if (e.key === "Escape") {
      overlay.remove();
      document.removeEventListener("keydown", escClose);
    }
  });
}

const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

/* UPDATE SLIDER */
function updateSlider() {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  track.style.transform = `translateX(-${index * 70}%)`;
}

/* NEXT */
nextBtn.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  updateSlider();
});

/* PREV */
prevBtn.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  updateSlider();
});

/* INIT */
updateSlider();

/* OPTIONAL: KEYBOARD SUPPORT */
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextBtn.click();
  if (e.key === "ArrowLeft") prevBtn.click();
});
/* =====================================
   SAFETY CHECK (NO JS ERROR)
===================================== */
window.addEventListener("error", (e) => {
  console.warn("JS warning:", e.message);
});




// /* =========================
//    SCROLL TO CARS
// ========================= */
// function scrollToCars() {
//   const carsSection = document.getElementById("cars");
//   if(carsSection){carsSection.scrollIntoView({behavior:"smooth"});}
// }

// /* =========================
//    REVEAL ON SCROLL
// ========================= */
// document.addEventListener("DOMContentLoaded",()=>{
//   const reveals = document.querySelectorAll(".reveal");
//   function revealOnScroll(){
//     const h=window.innerHeight;
//     reveals.forEach(el=>{
//       if(el.getBoundingClientRect().top<h-100){el.classList.add("active");}
//     });
//   }
//   window.addEventListener("scroll",revealOnScroll);
//   revealOnScroll();
// });

// /* =========================
//    FULLSCREEN PREVIEW
// ========================= */
// const preview=document.querySelector(".model-preview");
// const previewImg=document.querySelector(".preview-slider img");
// const closeBtn=document.querySelector(".close-btn");
// const nextBtn=document.querySelector(".preview-slider .next");
// const prevBtn=document.querySelector(".preview-slider .prev");

// let images=[],index=0;

// const gallery={
//   "Ferrari Roma":["images/car/img1.png","images/car/img1.png","images/car/img6.png"],
//   "SF90 Stradale":["images/car/img2.png","images/car/img2.png","images/car/img5.png"],
//   "Purosangue":["images/car/img3.png","images/car/img3.png","images/car/img4.png"]
// };

// document.querySelectorAll(".car-card img").forEach(img=>{
//   img.addEventListener("click",()=>{
//     const carName=img.parentElement.querySelector("h3").innerText;
//     images=gallery[carName]||[img.src];
//     index=0;
//     updatePreview();
//     preview.classList.add("active");
//   });
// });

// function updatePreview(){previewImg.src=images[index];}

// nextBtn.addEventListener("click",()=>{index=(index+1)%images.length;updatePreview();});
// prevBtn.addEventListener("click",()=>{index=(index-1+images.length)%images.length;updatePreview();});
// closeBtn.addEventListener("click",()=>{preview.classList.remove("active");});
// document.addEventListener("keydown",e=>{
//   if(!preview.classList.contains("active"))return;
//   if(e.key==="ArrowRight")nextBtn.click();
//   if(e.key==="ArrowLeft")prevBtn.click();
//   if(e.key==="Escape")preview.classList.remove("active");
// });

// // Slider

// // Modal
// const modal = document.getElementById("carModal");
// const modalImg = document.getElementById("modalImg");
// const closeModal = document.getElementById("closeModal");

// slides.forEach(slide => {
//   slide.addEventListener("click", () => {
//     modal.classList.add("active");
//     modalImg.src = slide.querySelector("img").src;
//   });
// });

// closeModal.addEventListener("click", () => modal.classList.remove("active"));
// modal.addEventListener("click", e => { if(e.target===modal) modal.classList.remove("active"); });

// // Init
// window.addEventListener("load", updateSlider);
// window.addEventListener("resize", updateSlider);

// /* =========================
//    VIDEO BUTTON
// ========================= */
// function goToModels(){window.location.href="models.html";}



// const luxuryBox = document.getElementById('luxuryVideoBox');
// const videoModal = document.getElementById('luxuryVideoModal');
// const luxuryVideo = document.getElementById('luxuryVideo');
// const closeVideoBtn = document.getElementById('closeVideoBtn');

// luxuryBox.addEventListener('click', () => {
//   videoModal.classList.add('active');
//   luxuryVideo.currentTime = 0;
//   luxuryVideo.muted = false; // remove mute if you want sound
//   luxuryVideo.play().catch(err => console.log('Video play blocked:', err));
// });

// closeVideoBtn.addEventListener('click', () => {
//   videoModal.classList.remove('active');
//   luxuryVideo.pause();
// });

// videoModal.addEventListener('click', (e) => {
//   if(e.target === videoModal) {
//     videoModal.classList.remove('active');
//     luxuryVideo.pause();
//   }
// });




