let landingPage = document.querySelector(".landing-page");
let imglist = ["land1.jpeg", "land2.jpg", "land3.jpeg", "land4.jpg"];

let backgroundOption = true;
let backgroundInterval;

function randomizbackground() {
  if (backgroundOption === true) {
    backgroundInterval = setInterval(() => {
      let randomimg = Math.floor(Math.random() * imglist.length);
      landingPage.style.backgroundImage = `url(../imgs/${imglist[randomimg]})`;
    }, 2000);
  }
}

let settingSide = document.querySelector(".setting-box ");
let openSettingbtn = document.querySelector(".setting-box i");
openSettingbtn.onclick = function () {
  settingSide.classList.toggle("open");
  this.classList.toggle("fa-spin");
  this.classList.toggle("red");
};

// ckeck local storage
let mainColor = localStorage.getItem("color-option");

if (mainColor !== null) {
  document.documentElement.style.setProperty("--main-color", mainColor);
  document.querySelectorAll(".colors-list li").forEach((ele) => {
    ele.classList.remove("active");
    if (ele.dataset.color === mainColor) {
      ele.classList.add("active");
    }
  });
}

//  change colors
const colorsList = document.querySelectorAll(".colors-list li");
colorsList.forEach((li) => {
  li.addEventListener("click", (e) => {
    document.documentElement.style.setProperty(
      "--main-color",
      e.target.dataset.color
    );
    localStorage.setItem("color-option", e.target.dataset.color);
    // e.target.parentElement.querySelectorAll(".active").forEach((ele) => {
    //   ele.classList.remove("active");
    // });
    // e.target.classList.add("active");
    handelAction(e);
  });
});

// randomback ground elements

let backgroundlocalitem = localStorage.getItem("background-option");

if (backgroundlocalitem !== null) {
  if (backgroundlocalitem === "true") {
    backgroundOption = true;
  } else {
    backgroundOption = false;
  }

  document.querySelectorAll(".random-background span").forEach((x) => {
    x.classList.remove("active");
  });
  if (backgroundlocalitem === "true") {
    document.querySelector(".random-background .yes").classList.add("active");
  } else {
    document.querySelector(".random-background .no").classList.add("active");
  }
}
let randombackEle = document.querySelectorAll(".random-background span");
randombackEle.forEach((span) => {
  span.addEventListener("click", (e) => {
    // e.target.parentElement.querySelectorAll(".active").forEach((ele) => {
    //   ele.classList.remove("active");
    // });
    // e.target.classList.add("active");
    handelAction(e);
    if (e.target.dataset.background === "yes") {
      backgroundOption = true;
      randomizbackground();
      localStorage.setItem("background-option", true);
    } else {
      backgroundOption = false;
      clearInterval(backgroundInterval);
      localStorage.setItem("background-option", false);
    }
  });
});

// our skils selectors
let ourSkills = document.querySelector(".our-skills");

let allSkills = document.querySelectorAll(".skill-box .skill-progres span");
// window.onscroll = function () {
//   let allScrool = this.pageYOffset;
//   // let windoHeight = this.innerHeight;
//   // let setTop = ourSkills.offsetTop;
//   if (allScrool >= (ourSkills.offsetTop + ourSkills.offsetHeight - window.innerHeight)) {

//     console.log("you are here")
//       allSkills.forEach(y=> {
//         y.style.width = y.dataset.width
//       })
//   }
// };

let observer = new IntersectionObserver((x) => {
  x.forEach((y) => {
    if (y.isIntersecting) {
      allSkills.forEach((skill) => {
        skill.style.width = skill.dataset.width;
      });
    }
  });
});

observer.observe(ourSkills);

// start gallery
let ourGallery = document.querySelectorAll(".our-gallery img");
ourGallery.forEach((img) => {
  img.addEventListener("click", (e) => {
    let overlay = document.createElement("div");
    overlay.className = "popup-overlay";
    document.body.appendChild(overlay);

    let popoupBox = document.createElement("div");
    // creat heading
    if (img.alt !== null) {
      let imageHeading = document.createElement("h3");
      let imageHeadingText = document.createTextNode(img.alt);
      imageHeading.appendChild(imageHeadingText);
      popoupBox.appendChild(imageHeading);
    }

    let popupImg = document.createElement("img");
    popoupBox.className = "popup-box";
    popupImg.src = img.src;
    popoupBox.appendChild(popupImg);
    document.body.appendChild(popoupBox);

    //creat clos btn
    let closeButton = document.createElement("span");
    let closeButtonText = document.createTextNode("X");
    closeButton.appendChild(closeButtonText);
    closeButton.className = "close-button";
    popoupBox.appendChild(closeButton);
  });
});

document.addEventListener("click", (e) => {
  if (e.target.className == "close-button") {
    e.target.parentElement.remove();
    document.querySelector(".popup-overlay").remove();
  }
});
// ens gallery
// // استماع لأي click في الصفحة
// document.addEventListener("click", (e) => {
//   // هل الضغط على صورة داخل our-gallery؟
//   const img = e.target.closest(".our-gallery img");
//   if (!img) return; // لو مش صورة، نخرج

//   // إنشاء Overlay
//   const overlay = document.createElement("div");
//   overlay.className = "popup-overlay";

//   // إنشاء صندوق الصورة
//   const popupBox = document.createElement("div");
//   popupBox.className = "popup-box";
//   popupBox.innerHTML = `
//     <img src="${img.src}" alt="">
//     <span class="close-btn">&times;</span>
//   `;

//   // إضافة العناصر للصفحة
//   document.body.append(overlay, popupBox);
// });

// navigation bullets
const allBullets = document.querySelectorAll(".nav-bullets .bullet");
// console.log(allBullets)
// allBullets.forEach(bullet=>{
//   bullet.addEventListener("click",(e)=>{
//     console.log(e.target.dataset.section)
//     document.querySelector('.'+e.target.dataset.section).scrollIntoView({
//       behavior:"smooth"
//     })
//   })
// })
// navigation bullets
const allLinks = document.querySelectorAll(".links li a");
scrollToSomeWhere(allBullets);
scrollToSomeWhere(allLinks);

const bulletsSpans = document.querySelectorAll(".bullets-option span");
const bulletsContainer = document.querySelector(".nav-bullets");
let bulletLocalItem = localStorage.getItem("bullets-option");
if (bulletLocalItem !== null) {
  bulletsSpans.forEach((span) => {
    span.classList.remove("active");
  });
  if (bulletLocalItem === "yes") {
    bulletsContainer.style.display = "block";
    document.querySelector(".bullets-option .yes").classList.add("active");
  } else {
    bulletsContainer.style.display = "none";
    document.querySelector(".bullets-option .no").classList.add("active");
  }
}
bulletsSpans.forEach((span) => {
  span.addEventListener("click", (e) => {
    if (span.dataset.display === "show") {
      bulletsContainer.style.display = "block";
      localStorage.setItem("bullets-option", "yes");
    } else {
      bulletsContainer.style.display = "none";
      localStorage.setItem("bullets-option", "no");
    }
    handelAction(e);
  });
});

// redy functions
// ################################
function scrollToSomeWhere(elements) {
  elements.forEach((ele) => {
    ele.addEventListener("click", (e) => {
      e.preventDefault();

      document.querySelector("." + e.target.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
}

function handelAction(ev) {
  ev.target.parentElement.querySelectorAll(".active").forEach((ele) => {
    ele.classList.remove("active");
  });
  ev.target.classList.add("active");
}

// rest site
document.querySelector(".reset-button").onclick = function () {
  localStorage.removeItem("background-option");
  localStorage.removeItem("bullets-option");
  localStorage.removeItem("color-option");

  window.location.reload();
};

let toggleBtn = document.querySelector(".toggle-menu");
let theLinks = document.querySelector(".links");
toggleBtn.onclick = function (e) {
  e.stopPropagation();
  this.classList.toggle("menu-active");
  theLinks.classList.toggle("open");
};

// document.addEventListener("click", (e) => {
//   if (e.target !== toggleBtn && e.target !== theLinks) {
//     if(theLinks.classList.contains("open")){
//       toggleBtn.classList.toggle("menu-active");
//     theLinks.classList.toggle("open");
//     }
//   }
// });

document.addEventListener("click", () => {
  toggleBtn.classList.remove("menu-active");
  theLinks.classList.remove("open");
});
theLinks.onclick = function (e) {
  e.stopPropagation();
};
