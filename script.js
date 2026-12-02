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

checkbox.addEventListener("change", function () {
    const color = document.getElementById("color").value;
    outputDiv.style.backgroundColor = color;
});

for (let i = 0; i < textfields.length; i++) {
    textfields[i].addEventListener("input", handleInput);
}

button.addEventListener("click", function () {
    outputDiv.remove();
});