const dialogue3 = [
    { name: "???",
    text: "Greetings, traveler. I'm a storyteller."},
  { name: "Old Storyteller",
    text: "Follow the shining stars above to find Santa’s way."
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
  if (index >= dialogue3.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue3[index].name;
  typeText(dialogue3[index].text, () => {
    index++;
    if (index === dialogue3.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();