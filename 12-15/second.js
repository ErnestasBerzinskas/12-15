const dialogue1 = [
    { name: "???",
    text: "Hi! I deliver letters for Santa."},
  { name: "Mail Carrier",
    text: "Take the north path through the quiet forest."
  }
 ]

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
  if (index >= dialogue1.length) {
    window.location.href = redirectURL;
    return;
  }
  nameBox.textContent = dialogue1[index].name;
  typeText(dialogue1[index].text, () => {
    index++;
    if (index === dialogue1.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue);

showDialogue();