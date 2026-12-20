// 1. pick up the magnifying glass
const magnifyingGlass = document.querySelector(".magnifying-glass");
const objects = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

// 2. remember magnifying glass location
let x = 0;
let y = 0;

// 3. when a key is pressed:
document.onkeydown = function(event) {
  // update: x and y,
  // limit to desk,
  // put magnifying glass down

  if (event.key === "ArrowUp") {
    y -= 10;
  }
  if (event.key === "ArrowDown") {
    y += 10;
  }
  if (event.key === "ArrowLeft") {
    x -= 10;
  }
  if (event.key === "ArrowRight") {
    x += 10;
  }

  if (x < 0) x = 0;
  if (x > 600) x = 600;
  if (y < 0) y = 0;
  if (y > 300) y = 300;

  magnifyingGlass.style.left = x - 10 + "px";
  magnifyingGlass.style.top = y - 10 + "px";

  // magnify items 

  stage.className = "stage";

  for (const obj of objects) {
    if (x === obj.offsetLeft && y === obj.offsetTop) {
      obj.classList.add("big");
      stage.classList.add("open-" + obj.id);
    } else {
      obj.classList.remove("big");
    }
  }
};
