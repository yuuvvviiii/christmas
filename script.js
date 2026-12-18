
const buildings = {
  house: {
    title: "🏡 Little House",
    message: "Welcome to your little Christmas world! I made this place just for you. ❤️"
  },

  cafe: {
    title: "☕ Memory Café",
    message: "A little café filled with our favourite memories. Your first quest is waiting!"
  },

  shop: {
    title: "🎁 Gift Shop",
    message: "Every little quest you complete brings you closer to a surprise!"
  },

  park: {
    title: "🎄 Christmas Park",
    message: "A magical little park, made brighter by you. ✨"
  }
};

function openBuilding(name) {
  const building = buildings[name];

  if (!building) return;

  document.getElementById("building-title").textContent =
    building.title;

  document.getElementById("building-message").textContent =
    building.message;

  document.getElementById("popup").classList.remove("hidden");

  document.getElementById("popup").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

function closeBuilding() {
  document.getElementById("popup").classList.add("hidden");
}

