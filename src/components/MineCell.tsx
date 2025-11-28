import type { Mine } from "../lib/Mine";

const MineCell: React.FC<Mine> = ({
  isMine,
  image,
  rowIndex,
  colIndex,
  isHiden,
  showMine,
}) => {

  console.log(isHiden + " is hiden")
  return (
    <div
      className="mine_container"
      onClick={() => {
        if (showMine) {
          showMine(rowIndex, colIndex);
          console.log(rowIndex + "   " + colIndex)
        }
      }}
    >
      <img
        style={{ display: isHiden ? "none" : "inline-block" }}
        className="mine_cell"
        data-is-mine={isMine}
        data-row-index={rowIndex}
        data-col-index={colIndex}
        src={image}
        alt="mine-cell"
      />
    </div>
  );
};

export default MineCell;
