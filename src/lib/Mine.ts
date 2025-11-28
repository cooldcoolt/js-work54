
import { getRnumber } from "../Utils";

import bomb from '../assets/bomb.jpg';
import smile from '../assets/smile.jpg';

export interface Mine {
  isMine: boolean;
  image: string;
  rowIndex:number;
  colIndex:number;
  isHiden: boolean;
  showMine?: ( rowIndex:number, colIndex:number) => void
   

};

const CreateMine = (size: number): Mine[][] => {
  const mines: Mine[][] = [];

  for (let i = 0; i < size; i++) {
    let innerMine: Mine[] = [];

    for (let k = 0; k < size; k++) {
      innerMine.push({
        isMine: false,
        image: smile,
        rowIndex: i,
        colIndex: k,
        isHiden:true
      }); 
    };
    mines.push(innerMine);

  };

  let rowR = getRnumber(0, mines.length);

  let colR = getRnumber(0, mines[rowR].length);

  mines[rowR][colR].image = bomb;
  mines[rowR][colR].isMine = true;

  return mines;
};

export default CreateMine;
