const dialogue5 = [
  { 
    name: "???",
    text: "Hello! I care for the reindeer.",
    image: "https://as1.ftcdn.net/v2/jpg/06/04/85/06/1000_F_604850635_Bgshz8YKzBgKWelroO7qRaHiZl7HZAHZ.webp"
  },
  { 
    name: "Reindeer Keeper (Kajus)",
    text: "Follow their hoofprints in the snow.",
    image: "https://media.istockphoto.com/id/1359714066/vector/ranger-in-uniform-protects-environment-forest-cartoon-male-officer-in-flat.jpg?s=612x612&w=0&k=20&c=Wb3t4hzF-nr19xbWc2RzpVxQDyTOVprgRabQxdpooZ4="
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

function showDialogue5() {
  if (index >= dialogue5.length) {
    window.location.href = redirectURL;
    return;
  }

  const current = dialogue5[index];

  nameBox.textContent = current.name;

  if (current.image) {
    portrait.src = current.image;
  } else {
    portrait.src = unknownImage;
  }

  typeText(current.text, () => {
    index++;
    if (index === dialogue5.length) {
      nextBtn.textContent = "Continue ▶";
    }
  });
}

nextBtn.addEventListener("click", showDialogue5);

showDialogue5();