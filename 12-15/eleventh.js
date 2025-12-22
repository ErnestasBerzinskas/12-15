const dialogue10 = [
    { name: "???",
    text: "I am the Ice Guardian.",
  image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
},
  { 
    name: "Ice Guardian (",
    text: "You may pass—the castle is near.",
    image: "https://static.wikia.nocookie.net/the-elder-scrolls-frostmarch/images/0/09/Hoarfrost-guardian_p1.jpg/revision/latest?cb=20180625010730"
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

function showDialogue10() {
  if (index >= dialogue10.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue10[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue10.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue10);

showDialogue10();