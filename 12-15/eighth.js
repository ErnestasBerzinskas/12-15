const dialogue7 = [
    { name: "???",
    text: "Hey there! I build toys."},
  { name: "Toy Maker",
    text: "Turn left at the candy cane sign."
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
  if (index >= dialogue7.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue7[index].name;
  typeText(dialogue7[index].text, () => {
    index++;
    if (index === dialogue7.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();