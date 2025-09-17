export default class Keyboard {
    // on veut que UNE instance de Keyboard donc on fait un Design Pattern Singleton ou le fait statique 
  constructor() {
    this.keys = new Set();
    document.addEventListener('keypress', (e) => {
      this.keys.add(e.code); // on utilise e.code pour avoir le nom de la touche
      console.log(this.keys);
    });
    document.addEventListener('keydup', (e) => {
      this.keys.delete(e.code); 
    });

   }

   isKeypressed(keyCode) {
     return this.keys.has(keyCode);
   }

   /* onKeyPress( keyCode, callback) {
      if (this.isKeypressed(keyCode)) { 

      }

} */

  /*   onKeyRelease(callback) {

    } */

}