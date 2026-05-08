const slider = document.getElementById("slider");
const videos = slider.querySelectorAll("video");

let index = 0;
const total = videos.length;

function playSlide(i) {
  slider.style.transform = `translateX(-${i * 100}%)`;

  videos.forEach(v => {
    v.pause();
    v.currentTime = 0;
  });

  const currentVideo = videos[i];
  currentVideo.play();

  currentVideo.onended = () => {
    index = (index + 1) % total;
    playSlide(index);
  };
}

playSlide(index);

document.querySelectorAll(".hover-video").forEach(video => {

  video.addEventListener("mouseenter", () => {
    video.play();

    video.muted = false;
  });

  video.addEventListener("mouseleave", () => {
    video.pause();
    video.currentTime = 0;
    video.muted = true; // back to mute
  });

});


const carouselTrack = document.getElementById("carouselTrack");
const allSlides = carouselTrack.querySelectorAll("img");

let currentSlideIndex = 0;
const totalSlidesCount = allSlides.length;

function moveToSlide(slideNumber) {
 
  carouselTrack.style.transform = `translateX(-${slideNumber * 100}%)`;
}

setInterval(() => {
  currentSlideIndex = (currentSlideIndex + 1) % totalSlidesCount;
  moveToSlide(currentSlideIndex);
}, 3000);


