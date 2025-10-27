const reviews = [
  {
    name: "Zakir Khan",
    job: "Comedian",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
    text: "Zakir Khan is a stand-up comedian, writer, and actor known for his relatable humor and storytelling style.",
  },
  {
    name: "Kenny Sebastian",
    job: "Standup Artist",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Kenny brings humor to everyday situations with his unique charm and observational comedy.",
  },
  {
    name: "Biswa Kalyan Rath",
    job: "Comedian & Writer",
    img: "https://randomuser.me/api/portraits/men/44.jpg",
    text: "Biswa’s sharp humor and intelligent punchlines make him one of the best stand-up comedians in India.",
  },
  {
    name: "Neeti Palta",
    job: "Performer",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Neeti combines wit and perspective to talk about modern-day life in India with humor and grace.",
  },
];

const img = document.querySelector("#img");
const author = document.querySelector("#author");
const job = document.querySelector("#job");
const info = document.querySelector("#info");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector("#random-btn");

let currentItem = 0;

window.addEventListener("DOMContentLoaded", function () {
  showPerson();
});

function showPerson() {
  const item = reviews[currentItem];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
}

nextBtn.addEventListener("click", function () {
  currentItem++;
  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }
  showPerson();
});

prevBtn.addEventListener("click", function () {
  currentItem--;
  if (currentItem < 0) {
    currentItem = reviews.length - 1;
  }
  showPerson();
});

randomBtn.addEventListener("click", function () {
  currentItem = Math.floor(Math.random() * reviews.length);
  showPerson();
});
