const box = document.getElementById("box");
const bgColor = document.getElementById("bgColor");
const radius = document.getElementById("radius");
const cssCode = document.getElementById("cssCode");

bgColor.addEventListener("input", () => {
    box.style.backgroundColor = bgColor.value;
    updateCode();
});

radius.addEventListener("input", () => {
    box.style.borderRadius = radius.value + "px";
    updateCode();
});

function updateCode() {
    cssCode.textContent =
        "background-color: " + box.style.backgroundColor + ";\n" +
        "border-radius: " + box.style.borderRadius + ";";
}
