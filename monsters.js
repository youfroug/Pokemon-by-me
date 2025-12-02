const embyImage = new Image();

embyImage.src = "Images/embySprite.png";
const draggleImage = new Image();
draggleImage.src = "Images/draggleSprite.png";
const monsters = {
  Emby: {
    position: {
      x: 280,
      y: 325,
    },
    image: {
      src: "Images/embySprite.png",
    },
    frames: {
      max: 4,
      hold: 30,
    },
    animate: true,
    name: "JP",
    attacks: [attacks.Tackle, attacks.Fireball],
  },
  Draggle: {
    position: {
      x: 800,
      y: 100,
    },
    image: {
      src: "Images/draggleSprite.png",
    },
    frames: {
      max: 4,
      hold: 30,
    },
    animate: true,
    isEnemy: true,
    name: "Jaylord",
    attacks: [attacks.Tackle, attacks.Fireball],
  },
};
