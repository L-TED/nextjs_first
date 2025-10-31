const ChampsImages = ({ src }) => {
  return (
    <div>
      <img
        style={{ width: "50px", height: "50px" }}
        src={
          "https://ddragon.leagueoflegends.com/cdn/15.21.1/img/champion/" + src
        }
        alt="champion images"
      ></img>
    </div>
  );
};

export default ChampsImages;
