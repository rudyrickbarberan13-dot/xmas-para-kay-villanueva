const introScreen = document.getElementById("introScreen");
const letterScreen = document.getElementById("letterScreen");
const inviteScreen = document.getElementById("inviteScreen");
const yesScreen = document.getElementById("yesScreen");

document.getElementById("openLetter").addEventListener("click", () => {
  introScreen.classList.add("hidden");
  letterScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("seeInvite").addEventListener("click", () => {
  letterScreen.classList.add("hidden");
  inviteScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const catMeme = document.getElementById("catMeme");
const catCaption = document.getElementById("catCaption");
const gentleNote = document.getElementById("gentleNote");

const catReactions = [
  {
    image: "https://chockit-mimimage-media.s3.amazonaws.com/media/memes/templates/otaf6wop5l41.jpg",
    caption: "please say yes? 🥺",
    note: "the cat is asking very politely."
  },
  {
    image: "https://shapes.inc/api/public/avatar/beluga-1sim",
    caption: "beluga says: pretty please? 😿",
    note: "even Beluga came to help me ask."
  },
  {
    image: "https://media.memestube.com/meme/maxwell-the-cat-dancing-green-screen-meme-download.webp",
    caption: "MAXWELL IS SPINNING FOR A YES 😭",
    note: "this is becoming a whole production."
  },
  {
    image: "https://i.pinimg.com/736x/52/ae/0a/52ae0a5db345a20a66e3b658ec8ca927.jpg",
    caption: "orange cat is confused but hopeful",
    note: "no rush — just one little Christmas date?"
  },
  {
    image: "https://i.chzbgr.com/full/10548192000/hC09233FB/hello-there-imgflipcom-think-s-time-my-belly-rubs",
    caption: "hello there... one yes, please",
    note: "last cat-powered request. the choice is still yours. ❤️"
  }
];

let noCount = 0;
noButton.addEventListener("click", () => {
  noCount += 1;
  const reaction = catReactions[Math.min(noCount - 1, catReactions.length - 1)];
  catMeme.src = reaction.image;
  catCaption.textContent = reaction.caption;
  gentleNote.textContent = reaction.note;

  const growth = Math.min(1 + noCount * 0.18, 2.15);
  yesButton.style.transform = `scale(${growth})`;
  yesButton.style.margin = `${Math.min(noCount * 3, 15)}px`;
  yesButton.style.fontSize = `${16 + Math.min(noCount * 2, 12)}px`;
  yesButton.style.padding = `${13 + Math.min(noCount * 2, 12)}px ${24 + Math.min(noCount * 3, 18)}px`;
  if (noCount >= 5) {
    catCaption.textContent = "the cats have submitted their request. 🐱";
    gentleNote.textContent = "You can still choose what feels right for you. ❤️";
  }
});

yesButton.addEventListener("click", () => {
  inviteScreen.classList.add("hidden");
  yesScreen.classList.remove("hidden");
  makeConfetti();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("backToInvite").addEventListener("click", () => {
  yesScreen.classList.add("hidden");
  inviteScreen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function makeConfetti() {
  const colors = ["#a52a32", "#d4ad6b", "#2f694c", "#f4e6ce"];
  for (let i = 0; i < 45; i++) {
    const piece = document.createElement("span");
    piece.textContent = i % 3 === 0 ? "♥" : "✦";
    piece.style.position = "fixed";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.top = "-25px";
    piece.style.zIndex = "10";
    piece.style.pointerEvents = "none";
    piece.style.color = colors[i % colors.length];
    piece.style.fontSize = `${12 + Math.random() * 18}px`;
    piece.style.transition = `transform ${2 + Math.random() * 2}s linear, opacity 3s`;
    document.body.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translateY(${window.innerHeight + 70}px) rotate(${Math.random() * 540}deg)`;
      piece.style.opacity = "0";
    });
    setTimeout(() => piece.remove(), 4200);
  }
}
