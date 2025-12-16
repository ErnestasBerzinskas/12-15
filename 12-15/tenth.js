const dialogue9 = [
    { name: "???",
    text: "I am the North Wind."},
  { name: "North Wind",
    text: "Walk forward until the air feels warm."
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
  if (index >= dialogue9.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue9[index].name;
  typeText(dialogue9[index].text, () => {
    index++;
    if (index === dialogue9.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();