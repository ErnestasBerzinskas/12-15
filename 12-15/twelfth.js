const dialogue11 = [
    { name: "???",
    text: "Welcome! I’m the Head Elf.",
  image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
  },
  { name: "Head Elf (Aš)",
    text: "Climb the golden steps ahead.",
    image: "https://cdn.vectorstock.com/i/1000v/75/50/cartoon-elf-face-with-big-eyes-and-a-grin-vector-50297550.jpg"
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

function showDialogue11() {
  if (index >= dialogue11.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue11[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue11.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue11);

showDialogue11();