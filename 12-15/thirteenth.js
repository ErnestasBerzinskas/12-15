const dialogue12 = [
    { name: "???",
    text: "You made it!",
    image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
  },
  { name: "Santa’s Helper (Robertas)",
    text: "Santa is waiting for you inside the castle! 🎅🎄",
    image: "https://www.shutterstock.com/image-illustration/santa-helper-cartoon-white-background-260nw-1249948081.jpg"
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

function showDialogue12() {
  if (index >= dialogue12.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue12[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue12.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue12);

showDialogue12();