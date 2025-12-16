const dialogue5 = [
    { name: "???",
    text: "Hello! I care for the reindeer."},
  { name: "Reindeer Keeper",
    text: "Follow their hoofprints in the snow."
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
  if (index >= dialogue5.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue5[index].name;
  typeText(dialogue5[index].text, () => {
    index++;
    if (index === dialogue5.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();