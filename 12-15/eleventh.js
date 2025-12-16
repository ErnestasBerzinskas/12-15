const dialogue10 = [
    { name: "???",
    text: "I am the Ice Guardian."},
   { name: "Ice Guardian",
    text: "You may pass—the castle is near."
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
  if (index >= dialogue10.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue10[index].name;
  typeText(dialogue10[index].text, () => {
    index++;
    if (index === dialogue10.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();