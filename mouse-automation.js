// On remplace le module manquant par un objet factice pour éviter le crash
const robot = {
    moveMouse: (x, y) => { console.log(`Simul: Bouge vers ${x}, ${y}`); },
    mouseClick: () => { console.log("Simul: Clic"); },
    getMousePos: () => ({ x: 0, y: 0 }),
    setMouseDelay: () => {}
};

class MouseAutomation {
  constructor() {
    this.clickDelay = 200; // délai entre les clics (ms)
  }

  // Effectuer un clic de souris
  async click(x, y, button = 'left') {
    return new Promise((resolve) => {
      robot.moveMouse(x, y);
      setTimeout(() => {
        robot.mouseClick(button);
        setTimeout(resolve, this.clickDelay);
      }, 100);
    });
  }

  // Effectuer un double-clic
  async doubleClick(x, y) {
    return new Promise((resolve) => {
      robot.moveMouse(x, y);
      setTimeout(() => {
        robot.mouseClick();
        setTimeout(() => {
          robot.mouseClick();
          setTimeout(resolve, this.clickDelay);
        }, 50);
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
