const dialogue4 = [
    { name: "???",
    text: "Hi! I sing Christmas songs here."},
    { name: "Young Caroler",
    text: "Listen for the bells to guide you uphill."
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
  if (index >= dialogue4.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue4[index].name;
  typeText(dialogue4[index].text, () => {
    index++;
    if (index === dialogue4.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();