const dialogue4 = [
  { 
    name: "???",
    text: "Hi! I sing Christmas songs here.",
    image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
  },
  { 
    name: "Young Caroler (Armandas)",
    text: "Listen for the bells to guide you uphill.",
    image: "https://cdn.vectorstock.com/i/1000v/03/21/singing-christmas-tree-character-vector-18980321.jpg"
  }
];

let index = 0;

const nameBox = document.getElementById("name");
const textBox = document.getElementById("text");
const nextBtn = document.getElementById("nextBtn");
const portrait = document.getElementById("portrait");

const redirectURL = "index.html";
const unknownImage = "images/unknown.png";

function typeText(text, callback) {
  let i = 0;
  textBox.textContent = "";
  nextBtn.disabled = true;

  const typing = setInterval(() => {
    textBox.textContent += text[i];
    i++;
    if (i === text.length) {
      clearInterval(typing);
      nextBtn.disabled = false;
      callback();
    }
  }, 35);
}

function showDialogue4() {
  if (index >= dialogue4.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue4[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue4.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue4);

showDialogue4();