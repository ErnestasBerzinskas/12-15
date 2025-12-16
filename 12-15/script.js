const dialogue = [
  { name: "???",
    text: "Hello! I’m a villager from the North Pole town." },
  { name: "Snowy Villager",
    text: "Follow the lanterns glowing in the snow to begin your journey."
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
  if (index >= dialogue.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue[index].name;
  typeText(dialogue[index].text, () => {
    index++;
    if (index === dialogue.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();