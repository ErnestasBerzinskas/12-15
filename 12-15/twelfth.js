const dialogue11 = [
    { name: "???",
    text: "Welcome! I’m the Head Elf."},
  { name: "Head Elf",
    text: "Climb the golden steps ahead."
}
];

let index = 0;
const nameBox = document.getElementById("name");
const textBox = document.getElementById("text");
const nextBtn = document.getElementById("nextBtn");

const redirectURL = "index.html";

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

function showDialogue() {
  if (index >= dialogue11.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue11[index].name;
  typeText(dialogue11[index].text, () => {
    index++;
    if (index === dialogue11.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();