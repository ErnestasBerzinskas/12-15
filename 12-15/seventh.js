const dialogue6 = [
  { 
    name: "???",
    text: "Snort! Im one of Santas reindeer.",
    image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
  },
  { 
    name: "Friendly Reindeer (Gerardas)",
    text: "Stay close and dont fear the cold.",
    image: "https://i.pinimg.com/736x/9b/0f/69/9b0f691118d761966dca998fbe0a91d7.jpg"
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

function showDialogue6() {
  if (index >= dialogue6.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue6[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue6.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue6);

showDialogue6();