const reviews = [
  {
    name: "Zakir Khan",
    job: "Comedian",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
    text: "Zakir Khan is a stand-up comedian known for his desi humor.",
  },
  {
    name: "Kenny Sebastian",
    job: "Performer",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Kenny brings humor to everyday life with charm and wit.",
  },
  {
    name: "Biswa Kalyan Rath",
    job: "Comedian & Writer",
    img: "https://randomuser.me/api/portraits/men/44.jpg",
    text: "Biswa’s sharp punchlines make him one of the best in India.",
  },
  {
    name: "Neeti Palta",
    job: "Standup Artist",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "Neeti’s humor brings a fresh perspective to Indian comedy.",
  },
];
const img = document.getElementById("img");
const name = document.getElementById("name");
const info = document.getElementById("info");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const randomBtn = document.getElementById("random");

let currentItem = 0;

window.addEventListener("DOMContentLoaded", showPerson);

function showPerson() {
  const item = reviews[currentItem];
  img.src = item.img;
  name.textContent = item.name;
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
