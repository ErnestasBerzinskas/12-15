const dialogue2 = [
    { name: "???",
    text: "Hello, I'm one of Santa's elves."},
  { name: "Kind Elf",
    text: "Cross the frozen bridge carefully and keep going."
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
  if (index >= dialogue2.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue2[index].name;
  typeText(dialogue2[index].text, () => {
    index++;
    if (index === dialogue2.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();