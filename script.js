// Reveal Animation
const element = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
  element.forEach((el) => {
    let windowheight = window.innerHeight;
    let elementtop = el.getBoundingClientRect().top;
    let go = 150;

    if (elementtop < windowheight - go) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });
});

// Skills Animation
const skills = document.querySelectorAll(".skil");
window.addEventListener("scroll", () => {
  skills.forEach((sk) => {
    let windowheight = window.innerHeight;
    let elementtop = sk.getBoundingClientRect().top;
    let go = 150;

    if (elementtop < windowheight - go) {
      sk.classList.add("active");
    } else {
      sk.classList.remove("active");
    }
  });
});
