
// CHRISTMAS TOWN - GAME ENGINE

const canvas = document.getElementById("town-canvas");
const ctx = canvas.getContext("2d");

const TILE = 32;
const COLS = 24;
const ROWS = 17;

canvas.width = COLS * TILE;
canvas.height = ROWS * TILE;

ctx.imageSmoothingEnabled = false;

// COLOURS
const colours = {
  snow: "#dceaf0",
  snowLight: "#f2f7f8",
  snowDark: "#b8cdd5",
  grass: "#739b75",
  path: "#c5aa83",
  pathLight: "#e1cba7",
  wood: "#87583f",
  roof: "#a44742",
  roofDark: "#713c3b",
  window: "#ffdc82"
};

// DRAW PIXEL
function pixel(x, y, w, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, w, h);
}

// DRAW SNOWY GROUND
function drawGround() {
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      pixel(
        x * TILE,
        y * TILE,
        TILE,
        TILE,
        colours.snow
      );

      if ((x * 7 + y * 11) % 5 === 0) {
        pixel(
          x * TILE + 8,
          y * TILE + 8,
          4,
          4,
          colours.snowDark
        );
      }

      if ((x * 3 + y * 5) % 9 === 0) {
        pixel(
          x * TILE + 21,
          y * TILE + 20,
          3,
          3,
          colours.snowLight
        );
      }
    }
  }
}

// DRAW WINDING PATH
function drawPath() {
  ctx.fillStyle = colours.path;

  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.lineTo(230, 250);
  ctx.lineTo(230, 180);
  ctx.lineTo(410, 180);
  ctx.lineTo(410, 250);
  ctx.lineTo(768, 250);
  ctx.lineTo(768, 310);
  ctx.lineTo(0, 310);
  ctx.closePath();
  ctx.fill();

  // Path details
  for (let x = 0; x < 768; x += 48) {
    pixel(x, 270, 8, 4, colours.pathLight);
    pixel(x + 20, 292, 5, 4, colours.pathLight);
  }
}

// DRAW A PIXEL TREE
function drawTree(x, y) {
  // Shadow
  pixel(x + 5, y + 47, 28, 8, "#a5bbc0");

  // Trunk
  pixel(x + 16, y + 34, 8, 18, "#79513b");

  // Leaves
  pixel(x + 12, y + 2, 16, 10, "#285a43");
  pixel(x + 6, y + 12, 28, 12, "#347653");
  pixel(x, y + 24, 40, 15, "#286446");

  // Snow on branches
  pixel(x + 12, y + 2, 16, 4, "#f5f8fa");
  pixel(x + 6, y + 12, 28, 4, "#f5f8fa");
  pixel(x, y + 24, 40, 4, "#f5f8fa");
}

// DRAW A COTTAGE
function drawHouse(x, y, roofColour, name) {
  // Shadow
  pixel(x - 5, y + 58, 110, 10, "#9db6bf");

  // Building walls
  pixel(x, y + 25, 100, 55, "#d7b58d");
  pixel(x + 5, y + 30, 90, 45, "#f0d6ac");

  // Roof
  pixel(x - 5, y + 15, 110, 15, roofColour);
  pixel(x + 5, y + 5, 90, 15, roofColour);
  pixel(x + 20, y - 5, 60, 15, roofColour);

  // Snow on roof
  pixel(x + 5, y + 5, 90, 5, "#f4f8fa");
  pixel(x + 20, y - 5, 60, 5, "#f4f8fa");

  // Door
  pixel(x + 42, y + 48, 18, 32, "#704631");
  pixel(x + 55, y + 63, 3, 3, "#ffdc82");

  // Windows
  pixel(x + 12, y + 39, 17, 17, "#ffdb83");
  pixel(x + 72, y + 39, 17, 17, "#ffdb83");

  pixel(x + 19, y + 39, 3, 17, "#a66c45");
  pixel(x + 12, y + 46, 17, 3, "#a66c45");

  pixel(x + 79, y + 39, 3, 17, "#a66c45");
  pixel(x + 72, y + 46, 17, 3, "#a66c45");
}

// DRAW CENTRAL CHRISTMAS TREE
function drawChristmasTree(x, y) {
  pixel(x + 18, y + 70, 20, 18, "#79513b");

  pixel(x + 17, y + 5, 22, 15, "#286446");
  pixel(x + 8, y + 20, 40, 18, "#32764e");
  pixel(x, y + 38, 56, 22, "#235d40");

  // Decorations
  pixel(x + 26, y + 15, 6, 6, "#ffdc82");
  pixel(x + 12, y + 31, 6, 6, "#e77b82");
  pixel(x + 39, y + 40, 6, 6, "#ffdc82");
  pixel(x + 25, y + 49, 6, 6, "#e77b82");

  // Star
  pixel(x + 25, y, 8, 8, "#ffdf70");
}

// DRAW THE WORLD
function drawWorld() {
  drawGround();
  drawPath();

  // Trees around the village
  drawTree(30, 40);
  drawTree(100, 100);
  drawTree(650, 35);
  drawTree(700, 100);
  drawTree(30, 360);
  drawTree(650, 370);
  drawTree(570, 60);
  drawTree(150, 370);
  drawTree(550, 350);

  // Buildings
  drawHouse(90, 100, "#a44742", "house");
  drawHouse(540, 100, "#537c9c", "cafe");
  drawHouse(90, 320, "#9d633e", "shop");
  drawHouse(540, 320, "#a44742", "park");

  // Christmas plaza
  drawChristmasTree(355, 195);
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
    pixel(
      flake.x,
      flake.y,
      flake.size,
      flake.size,
      "#ffffff"
    );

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
