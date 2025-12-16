const dialogue8 = [
    { name: "???",
    text: "Ho ho! I guard this path."},
   { name: "Snowman",
    text: "Slide down the icy slope to move faster!"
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
  if (index >= dialogue8.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue8[index].name;
  typeText(dialogue8[index].text, () => {
    index++;
    if (index === dialogue8.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();