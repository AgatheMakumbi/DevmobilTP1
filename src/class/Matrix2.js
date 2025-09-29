export default class Matrix2 {
  /* Le constructeur doit recevoir au minimum la largeur et la hauteur de la matrice 2D.*/
  constructor(nbRows, nbCols) {
    this.nbRows = nbRows;
    this.nbCols = nbCols;
    this.grid = this.createEmptyGrid();
  }

  createEmptyGrid(){
    const grid = [];
    for(let r = 0; r < this.nbRows; r++){
      const row = [];
      for(let c = 0; c < this.nbCols; c++){
        row.push(randomizeBool(0.5)); // 50% de chance d'être vivant ou mort
      }
      grid.push(row);
    }
    return grid;
    console.log(grid);
  }

  randomizeBool(prop) {
    const state = math.random() < prop ? 1 : 0;
  }
}
