const dialogue2 = [
    { 
      name: "???",
    text: "Hello, I'm one of Santa's elves.",
  image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
},
  { 
    name: "Kind Elf (Simona)",
    text: "Cross the frozen bridge carefully and keep going.",
    image: "https://media.istockphoto.com/id/1282586409/vector/happy-cute-little-kid-boy-and-girl-wearing-green-elf-christmas-costume.jpg?s=612x612&w=0&k=20&c=8EwA9fxUzdAGC-6bU1hCt4pe29WNDsg6GvOSUONA3YQ="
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

function showDialogue2() {
  if (index >= dialogue2.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue2[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue2.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue2);

showDialogue2();