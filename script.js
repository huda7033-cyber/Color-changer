const box = document.getElementById("box");
const cssCode = document.getElementById("cssCode");

const inputs = {
  offsetX: document.getElementById("offsetX"),
  offsetY: document.getElementById("offsetY"),
  blur: document.getElementById("blur"),
  spread: document.getElementById("spread"),
  color: document.getElementById("color")
};

function updateShadow() {
  const { offsetX, offsetY, blur, spread, color } = inputs;
  const shadow = `${offsetX.value}px ${offsetY.value}px ${blur.value}px ${spread.value}px ${color.value}`;
  
  box.style.boxShadow = shadow;
  cssCode.value = `box-shadow: ${shadow};`;
}

Object.values(inputs).forEach(input => {
  input.addEventListener("input", updateShadow);
});

updateShadow();