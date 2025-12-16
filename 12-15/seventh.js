const dialogue6 = [
    { name: "???",
    text: "Snort! Im one of Santas reindeer."},
  { name: "Friendly Reindeer",
    text: "Stay close and dont fear the cold."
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
  if (index >= dialogue6.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue6[index].name;
  typeText(dialogue6[index].text, () => {
    index++;
    if (index === dialogue6.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();