const dialogue12 = [
    { name: "???",
    text: "You made it!"},
  { name: "Santa’s Helper",
    text: "Santa is waiting for you inside the castle! 🎅🎄"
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
  if (index >= dialogue12.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue12[index].name;
  typeText(dialogue12[index].text, () => {
    index++;
    if (index === dialogue12.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();