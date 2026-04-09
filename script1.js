document.addEventListener("DOMContentLoaded", () => {
  const s1 = document.querySelector(".slide1");
  const s2 = document.querySelector(".slide2");

  const imgs = [
    "images/1.jpg",
    "images/2.jpg",
    "images/3.jpg",
    "images/4.jpg",
    "images/5.jpg",
    "images/6.jpg"
  ];

  let i = 0;
  let show1 = true;

  s1.style.backgroundImage = `url("${imgs[i]}")`;

  setInterval(() => {
    i = (i + 1) % imgs.length;

    if (show1) {
      s2.style.backgroundImage = `url("${imgs[i]}")`;
      s1.style.opacity = 0;
      s2.style.opacity = 1;
      s1.style.transform = "scale(1)";
      s2.style.transform = "scale(1.07)";
    } else {
      s1.style.backgroundImage = `url("${imgs[i]}")`;
      s2.style.opacity = 0;
      s1.style.opacity = 1;
      s2.style.transform = "scale(1)";
      s1.style.transform = "scale(1.07)";
    }

    show1 = !show1;
  }, 4000);
});
