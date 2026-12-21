const firebaseConfig = {
  apiKey: "AIzaSyC_DH5X07VkKMjyGFkqS6l9CpF9ukUoqNI",
  authDomain: "wishtree-96387.firebaseapp.com",
  databaseURL: "https://wishtree-96387-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "wishtree-96387",
  storageBucket: "wishtree-96387.firebasestorage.app",
  messagingSenderId: "126807925015",
  appId: "1:126807925015:web:09e1dfb015fa7f8b749752"
};
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

const notes = document.getElementById("notes");
const noteButton = document.getElementById("noteButton");
const noteBox = document.getElementById("noteBox");
const noteForm = document.getElementById("noteForm");
const noteName = document.getElementById("noteName");
const noteMessage = document.getElementById("noteMessage");
const noteCancel = document.getElementById("noteCancel");

const noteBook = firebase.database().ref("notes");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "form " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);
    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount
}

notebook.on("child_added", function(snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});
 
function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
 
    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
})

closeButton.addEventListener("click", function () {
    readBox.close();
})

function showNote(note) {
    const card = document.createElement("div");
    const name = document.createElement("strong");
    const message = document.createElement("p");

    card.className = "sticky-note";
    name.textContent = note.name;
    message.textContent = note.message;

    card.appendChild(name);
    card.appendChild(message);
    notes.appendChild(card);
}

noteBook.on("child_added", function(snapshot) {
    showNote(snapshot.val());
});

noteButton.addEventListener("click", function() {
    noteBox.showModal();
});

noteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    noteBook.push({
        name: noteName.value.trim(),
        message: noteMessage.value.trim()
    });

    noteForm.reset();
    noteBox.close();
});

noteCancel.addEventListener("click", function() {
    noteBox.close();
});
