const checkbox = document.getElementById("divStyle");
const textfields = document.getElementsByClassName("textfield");
const button = document.querySelector("#removeButton");
const outputDiv = document.getElementById("outputDiv");

function handleInput(e) {
    console.log("Avsändare (target):", e.target);

    if (e.target.id === "content") {
        outputDiv.innerHTML = e.target.value;
    }
}
