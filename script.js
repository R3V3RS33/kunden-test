const testText = document.querySelector("#testText");

let angle = -12;
let direction = 1;

function rotateText() {
  angle += direction * 0.35;

  if (angle > 12 || angle < -12) {
    direction *= -1;
  }

  testText.style.transform = `rotate(${angle}deg)`;
  requestAnimationFrame(rotateText);
}

rotateText();
