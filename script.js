const notesContainer = document.querySelector(".notes-container");
const createbtn = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");

showNotes();

createbtn.addEventListener("click", ()=>{
    let inputbox = document.createElement("p");
    let img = document.createElement("img");
    inputbox.className = "input-box";
    inputbox.setAttribute("contenteditable", "true");
    img.src = "delete.png";
    inputbox.appendChild(img);
    notesContainer.appendChild(inputbox);
})

notesContainer.addEventListener("click", function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove();
        updatestorage()
    }
});
notesContainer.addEventListener("input", function(e) {
    if (e.target.classList.contains("input-box")) {
        updatestorage();
    }
});

function showNotes(){
    notesContainer.innerHTML = localStorage.getItem("notes") || "";
}

function updatestorage(){
    localStorage.setItem("notes", notesContainer.innerHTML)
}