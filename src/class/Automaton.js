import Matrix2 from "./Matrix2";

export default class Automaton {
  /*Le constructeur doit recevoir au minimum la largeur et la hauteur de la matrice 2D. Ajoutez-y un paramètre optionnel pour la taille (en px) des cases et deux paramètres pour les couleurs (vivant / mort).*/ 
  constructor(matrix, cellSize, colorAlive, colorDead) {
    this.matrix = new Matrix2();
    this.cellSize = 10;
    this.colorAlive = "#000000";
    this.colorDead = "#FFFFFF";
  }
  
  draw(ctx) {}

}
  