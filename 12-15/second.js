const dialogue1 = [
  {
    name: "???",
    text: "Hi! I deliver letters for Santa.",
    image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
  },
  {
    name: "Mail Carrier (Giedrius)",
    text: "Take the north path through the quiet forest.",
    image: "https://www.shutterstock.com/shutterstock/photos/2692100829/display_1500/stock-vector-cartoon-mail-carrier-in-blue-uniform-walking-with-a-festive-envelope-that-reads-merry-christmas-2692100829.jpg"
  }
];

let index = 0;

const nameBox = document.getElementById("name");
const textBox = document.getElementById("text");
const nextBtn = document.getElementById("nextBtn");
const portrait = document.getElementById("portrait");

const redirectURL = "index.html";
const unknownImage = "images/unknown.png";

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

function showDialogue1() {
  if (index >= dialogue1.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue1[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue1.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue1);

showDialogue1();