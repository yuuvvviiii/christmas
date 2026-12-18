
// CHRISTMAS TOWN - STARDew STYLE GAME ENGINE

const canvas = document.getElementById("town-canvas");
const ctx = canvas.getContext("2d");

const TILE = 32;
const COLS = 24;
const ROWS = 17;

canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;
ctx.imageSmoothingEnabled = false;

const C = {
  snow: "#e4edf0",
  snowLight: "#f7f9f7",
  snowShadow: "#c5d8dc",
  grass: "#668d65",
  grassDark: "#496f52",
  path: "#b99a75",
  pathLight: "#d8bd98",
  wood: "#79503b",
  wall: "#e8c99f",
  roof: "#984b49",
  roofDark: "#683b40",
  green: "#286044",
  greenLight: "#3d7951",
  window: "#ffdc82"
};

function pixel(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

// SNOWY GRASS
function drawGround() {
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const px = x * TILE;
      const py = y * TILE;

      pixel(px, py, TILE, TILE, C.snow);

      if ((x * 7 + y * 13) % 6 === 0) {
        pixel(px + 5, py + 8, 5, 3, C.snowShadow);
        pixel(px + 22, py + 23, 4, 3, C.snowLight);
      }

      if ((x * 3 + y * 5) % 13 === 0) {
        pixel(px + 12, py + 18, 8, 5, C.grass);
        pixel(px + 14, py + 16, 5, 3, C.snow);
      }
    }
  }
}

// WINDING VILLAGE PATH
function drawPath() {
  ctx.fillStyle = C.path;
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.lineTo(225, 260);
  ctx.lineTo(225, 220);
  ctx.lineTo(390, 220);
  ctx.lineTo(390, 260);
  ctx.lineTo(768, 260);
  ctx.lineTo(768, 320);
  ctx.lineTo(0, 320);
  ctx.closePath();
  ctx.fill();

  for (let x = 0; x < 768; x += 40) {
    pixel(x, 273, 12, 4, C.pathLight);
    pixel(x + 19, 296, 7, 4, C.pathLight);
  }
}

// PINE TREES
function drawTree(x, y) {
  pixel(x + 7, y + 45, 28, 7, C.snowShadow);
  pixel(x + 16, y + 34, 9, 17, C.wood);

  pixel(x + 12, y + 2, 17, 12, C.green);
  pixel(x + 7, y + 13, 27, 14, C.greenLight);
  pixel(x, y + 25, 42, 17, C.green);

  pixel(x + 12, y + 2, 17, 4, C.snowLight);
  pixel(x + 7, y + 13, 27, 4, C.snowLight);
  pixel(x, y + 25, 42, 4, C.snowLight);

  pixel(x + 11, y + 21, 5, 5, "#d75c62");
  pixel(x + 28, y + 31, 5, 5, "#f4ce67");
}

// DETAILED COTTAGES
function drawHouse(x, y, roof) {
  // Shadow
  pixel(x - 6, y + 69, 112, 10, C.snowShadow);

  // Walls
  pixel(x, y + 23, 100, 57, C.wood);
  pixel(x + 5, y + 27, 90, 48, C.wall);

  // Roof
  pixel(x - 7, y + 14, 114, 15, C.roofDark);
  pixel(x + 3, y + 5, 94, 16, roof);
  pixel(x + 19, y - 5, 62, 16, roof);

  // Snow roof layers
  pixel(x + 3, y + 5, 94, 5, C.snowLight);
  pixel(x + 19, y - 5, 62, 5, C.snowLight);
  pixel(x - 7, y + 14, 114, 5, C.snowLight);

  // Chimney
  pixel(x + 72, y - 17, 13, 24, C.wood);
  pixel(x + 69, y - 19, 19, 5, C.snowLight);

  // Door
  pixel(x + 40, y + 47, 20, 33, C.wood);
  pixel(x + 55, y + 62, 3, 3, C.window);

  // Windows
  pixel(x + 11, y + 38, 19, 19, C.window);
  pixel(x + 70, y + 38, 19, 19, C.window);

  pixel(x + 19, y + 38, 3, 19, C.wood);
  pixel(x + 11, y + 46, 19, 3, C.wood);
  pixel(x + 78, y + 38, 3, 19, C.wood);
  pixel(x + 70, y + 46, 19, 3, C.wood);
}

// CHRISTMAS TOWN SQUARE
function drawChristmasTree(x, y) {
  pixel(x + 18, y + 69, 20, 20, C.wood);

  pixel(x + 17, y + 7, 22, 16, C.green);
  pixel(x + 9, y + 22, 39, 18, C.greenLight);
  pixel(x, y + 39, 57, 24, C.green);

  pixel(x + 17, y + 7, 22, 4, C.snowLight);
  pixel(x + 9, y + 22, 39, 4, C.snowLight);
  pixel(x, y + 39, 57, 4, C.snowLight);

  pixel(x + 25, y, 8, 8, "#ffdf70");
  pixel(x + 13, y + 31, 6, 6, "#e66b76");
  pixel(x + 38, y + 43, 6, 6, "#ffdf70");
  pixel(x + 25, y + 52, 6, 6, "#e66b76");
  pixel(x + 25, y + 20, 6, 6, "#ffdf70");
}

// STREET LAMPS
function drawLamp(x, y) {
  pixel(x + 7, y + 12, 5, 28, C.wood);
  pixel(x + 2, y + 5, 15, 13, "#4b4c52");
  pixel(x + 5, y + 8, 9, 7, C.window);
  pixel(x, y + 3, 19, 4, C.wood);
}

// SNOWMAN
function drawSnowman(x, y) {
  pixel(x + 5, y + 22, 23, 15, C.snowLight);
  pixel(x + 9, y + 9, 16, 15, C.snowLight);
  pixel(x + 10, y + 5, 14, 5, C.wood);
  pixel(x + 14, y + 14, 3, 3, "#303d48");
  pixel(x + 21, y + 14, 3, 3, "#303d48");
  pixel(x + 17, y + 20, 5, 3, "#d77b54");
}

// COMPLETE WORLD
function drawWorld() {
  drawGround();
  drawPath();

  // Forest
  drawTree(15, 35);
  drawTree(80, 30);
  drawTree(650, 25);
  drawTree(710, 70);
  drawTree(20, 365);
  drawTree(650, 390);
  drawTree(570, 35);
  drawTree(150, 390);

  // Four cottages
  drawHouse(90, 100, "#a44742");
  drawHouse(540, 100, "#537c9c");
  drawHouse(90, 320, "#a66b3e");
  drawHouse(540, 320, "#a44742");

  // Town square
  drawChristmasTree(355, 195);

  // Decorations
  drawLamp(255, 225);
  drawLamp(470, 225);
  drawSnowman(300, 340);
  drawSnowman(465, 340);

  // Small bushes
  pixel(235, 365, 25, 12, C.green);
  pixel(235, 361, 25, 5, C.snowLight);
  pixel(490, 365, 25, 12, C.green);
  pixel(490, 361, 25, 5, C.snowLight);
}

// FALLING SNOW
const snowflakes = [];

for (let i = 0; i < 65; i++) {
  snowflakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    speed: 0.5 + Math.random() * 1.5,
    size: 2 + Math.random() * 2
  });
}

function animateSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawWorld();

  snowflakes.forEach(flake => {
    pixel(flake.x, flake.y, flake.size, flake.size, "#ffffff");

    flake.y += flake.speed;
    flake.x += Math.sin(flake.y / 20) * 0.3;

    if (flake.y > canvas.height) {
      flake.y = -5;
      flake.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateSnow);
}

animateSnow();


// BUILDING CLICK INTERACTIONS

const messageBox = document.getElementById("game-message");

const buildings = [
  {
    name: "Your Little Home",
    x: 85, y: 95, width: 110, height: 85
  },
  {
    name: "Christmas Cafe",
    x: 535, y: 95, width: 110, height: 85
  },
  {
    name: "Gift Shop",
    x: 85, y: 315, width: 110, height: 85
  },
  {
    name: "Memory House",
    x: 535, y: 315, width: 110, height: 85
  }
];

canvas.style.cursor = "pointer";

canvas.addEventListener("click", function(event) {
  const rect = canvas.getBoundingClientRect();

  const mouseX = (event.clientX - rect.left) * (canvas.width / rect.width);
  const mouseY = (event.clientY - rect.top) * (canvas.height / rect.height);

  let clickedBuilding = null;

  buildings.forEach(building => {
    if (
      mouseX >= building.x &&
      mouseX <= building.x + building.width &&
      mouseY >= building.y &&
      mouseY <= building.y + building.height
    ) {
      clickedBuilding = building;
    }
  });

  if (clickedBuilding) {
    messageBox.textContent = clickedBuilding.name + " — Coming soon! ♡";
  } else {
    messageBox.textContent = "You are exploring Christmas Town! ❄";
  }
});
