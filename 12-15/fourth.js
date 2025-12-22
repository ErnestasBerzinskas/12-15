const dialogue3 = [
  {
    name: "???",
    text: "Greetings, traveler. I'm a storyteller.",
    image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
  },
  { 
    name: "Old Storyteller (Oskaras)",
    text: "Follow the shining stars above to find Santa’s way.",
    image: "https://static.vecteezy.com/system/resources/thumbnails/036/498/126/small/ai-generated-3d-cartoon-of-an-elderly-character-engaged-in-reading-a-book-isolated-on-transparent-background-png.png"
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

function showDialogue3() {
  if (index >= dialogue3.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue3[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue3.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue3);

showDialogue3();