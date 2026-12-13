const start = document.getElementById("start");
const stop = document.getElementById("stop");

function getColor() {
  //hexcode have values from #000000 to  #ffffff according to hexadecimal 0123456789ABCDEF
  randInt = Math.floor(Math.random() * 16777216);
  hexCode = `#${randInt.toString(16).padStart(6, "0")}`;
  console.log(hexCode);
  return hexCode;
}

function changeColor() {
  document.body.style.backgroundColor = getColor();
}

let frequent;
function startColoring() {
  frequent = setInterval(changeColor, 500);
}

function stopColoring() {
  clearInterval(frequent);
}
start.addEventListener("click", startColoring);
stop.addEventListener("click", stopColoring);
