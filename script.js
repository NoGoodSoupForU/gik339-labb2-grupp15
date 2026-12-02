const checkbox = document.getElementById("divStyle");
const textfields = document.getElementsByClassName("textfield");
const button = document.querySelector("#removeBtn");
const outputDiv = document.getElementById("output");

function handleInput(e) {
    console.log("Avsändare (target):", e.target);

    if (e.target.id === "content") {
        outputDiv.textContent = e.target.value;
    }
}
