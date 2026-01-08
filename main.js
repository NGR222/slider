const images = [
  {
    img: "../imges/first-image.png",
    city: "Rostov-on-Don LCD admiral",
    area: "81 m2",
    repair: "3.5 months",
    cost: "Upon request",
  },

  {
    img: "../imges/second-image.png",
    city: "Sochi Thieves",
    area: "105 m2",
    repair: "4 months",
    cost: "Upon request",
  },

  {
    img: "../imges/third-imge.png",
    city: "Rostov-on-Don Patriotic",
    area: "93 m2",
    repair: "3 months",
    cost: "Upon request",
  },
];

// Переменные

const page = document.querySelector(".page");
const leftButton = document.querySelector(".left");
const rightButton = document.querySelector(".right");
let imagesConteiner = document.querySelector(".images");
let city = document.querySelector(".city");
let area = document.querySelector(".area");
let repair = document.querySelector(".repair");
let cost = document.querySelector(".cost");

let currentIndex = 0;

// Функции

function add() {
  if (currentIndex < images.length - 1) {
    currentIndex += 1;
  } else {
    currentIndex = 0;
  }

  console.log(currentIndex);

  imagesConteiner.style.backgroundImage = `url(${images[currentIndex].img})`;
  city.textContent = images[currentIndex].city;
  area.textContent = images[currentIndex].area;
  repair.textContent = images[currentIndex].repair;
  cost.textContent = images[currentIndex].cost;
}

function remove() {
  if (currentIndex > 0) {
    currentIndex -= 1;
    console.log(currentIndex);
    imagesConteiner.style.backgroundImage = `url(${images[currentIndex].img})`;
    city.textContent = images[currentIndex].city;
    area.textContent = images[currentIndex].area;
    repair.textContent = images[currentIndex].repair;
    cost.textContent = images[currentIndex].cost;
  } else {
    currentIndex = images.length - 1;
    console.log(currentIndex);
    imagesConteiner.style.backgroundImage = `url(${images[currentIndex].img})`;
    city.textContent = images[currentIndex].city;
    area.textContent = images[currentIndex].area;
    repair.textContent = images[currentIndex].repair;
    cost.textContent = images[currentIndex].cost;
  }
}

// Обработчики

document.addEventListener("DOMContentLoaded", function () {
  imagesConteiner.style.backgroundImage = `url(${images[currentIndex].img})`;
  city.textContent = images[currentIndex].city;
  area.textContent = images[currentIndex].area;
  repair.textContent = images[currentIndex].repair;
  cost.textContent = images[currentIndex].cost;
});

document.addEventListener("DOMContentLoaded", function () {
  dots[currentIndex].classList.add("dots-active");
});

document.addEventListener("DOMContentLoaded", function () {
  cityName[currentIndex].classList.add("city-name__active");
});

rightButton.addEventListener("click", add);
rightButton.addEventListener("click", dotsActive);
rightButton.addEventListener("click", cityNameActive);

leftButton.addEventListener("click", remove);
leftButton.addEventListener("click", dotsActiveLeftButton);
leftButton.addEventListener("click", cityNameActiveLeftButton);

// Переключатели

const dots = document.querySelectorAll(".slider-switcher__dots-block-item");

function dotsActive() {
  dots[currentIndex].classList.add("dots-active");

  if (currentIndex === 0) {
    dots[dots.length - 1].classList.remove("dots-active");
  } else {
    dots[currentIndex - 1].classList.remove("dots-active");
  }
}

function dotsActiveLeftButton() {
  dots[currentIndex].classList.add("dots-active");

  if (currentIndex === dots.length - 1) {
    dots[0].classList.remove("dots-active");
  } else {
    dots[currentIndex + 1].classList.remove("dots-active");
  }
}

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    imagesConteiner.style.backgroundImage = `url(${images[i].img})`;
    city.textContent = images[i].city;
    area.textContent = images[i].area;
    repair.textContent = images[i].repair;
    cost.textContent = images[i].cost;
    dots.forEach((d) => d.classList.remove("dots-active"));
    dots[i].classList.add("dots-active");
    currentIndex = i;

    cityName.forEach((d) => d.classList.remove("city-name__active"));
    cityName[i].classList.add("city-name__active");
  });
}

// Города

const cityName = document.querySelectorAll(".city-name");

function cityNameActive() {
  cityName[currentIndex].classList.add("city-name__active");

  if (currentIndex === 0) {
    cityName[cityName.length - 1].classList.remove("city-name__active");
  } else {
    cityName[currentIndex - 1].classList.remove("city-name__active");
  }
}

function cityNameActiveLeftButton() {
  cityName[currentIndex].classList.add("city-name__active");

  if (currentIndex === cityName.length - 1) {
    cityName[0].classList.remove("city-name__active");
  } else {
    cityName[currentIndex + 1].classList.remove("city-name__active");
  }
}

for (let i = 0; i < dots.length; i++) {
  cityName[i].addEventListener("click", function () {
    imagesConteiner.style.backgroundImage = `url(${images[i].img})`;
    city.textContent = images[i].city;
    area.textContent = images[i].area;
    repair.textContent = images[i].repair;
    cost.textContent = images[i].cost;
    cityName.forEach((d) => d.classList.remove("city-name__active"));
    cityName[i].classList.add("city-name__active");
    currentIndex = i;

    dots.forEach((d) => d.classList.remove("dots-active"));
    dots[i].classList.add("dots-active");

  });
}