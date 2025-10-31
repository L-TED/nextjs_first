import ChampsImages from "../atom/ChampsImages";
import Text from "../atom/Text";

const Card = (props) => {
  return (
    <div>
      <ChampsImages {...props} />
      <Text {...props} />
    </div>
  );
};

export default Card;
