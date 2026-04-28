const robot = require('robotjs');

class MouseAutomation {
  constructor() {
    this.clickDelay = 50; // Délai drastiquement réduit pour enchaîner les actions plus vite
  }

  // Effectuer un clic de souris
  async click(x, y, button = 'left') {
    return new Promise((resolve) => {
      const safeX = Math.round(Number(x)) || 0;
      const safeY = Math.round(Number(y)) || 0;
      robot.moveMouse(safeX, safeY);
      // Petite pause pour laisser le jeu enregistrer le mouvement
      setTimeout(() => {
        // Maintient le clic enfoncé (Crucial pour que le jeu le détecte)
        robot.mouseToggle("down", button);
        setTimeout(() => {
          // Relâche le clic après 40ms
          robot.mouseToggle("up", button);
          setTimeout(resolve, this.clickDelay);
        }, 40);
      }, 50);
    });
  }

  // Effectuer un double-clic
  async doubleClick(x, y) {
    return new Promise((resolve) => {
      const safeX = Math.round(Number(x)) || 0;
      const safeY = Math.round(Number(y)) || 0;
      robot.moveMouse(safeX, safeY);
      setTimeout(() => {
        robot.mouseToggle("down");
        setTimeout(() => {
          robot.mouseToggle("up");
          setTimeout(() => {
            robot.mouseToggle("down");
            setTimeout(() => {
              robot.mouseToggle("up");
              setTimeout(resolve, this.clickDelay);
            }, 40);
          }, 50);
        }, 40);
      }, 100);
    });
  }

  // Appuyer sur une touche
  async pressKey(key) {
    return new Promise((resolve) => {
      robot.keyTap(key);
      setTimeout(resolve, this.clickDelay);
    });
  }

  // Taper du texte
  async typeText(text) {
    return new Promise((resolve) => {
      robot.typeString(text);
      setTimeout(resolve, this.clickDelay);
    });
  }

  // Définir le délai entre les actions
  setClickDelay(ms) {
    this.clickDelay = ms;
  }

  // Effectuer une séquence de clics
  async clickSequence(positions) {
    for (const { x, y, delay = this.clickDelay } of positions) {
      await this.click(x, y);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

module.exports = MouseAutomation;
