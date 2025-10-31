import { champions } from "@/champs";
import Image from "next/image";

const page = async ({ params }) => {
  const { id } = await params;
  const result = Object.values(champions.data).find((v) => v.id == id);
  return (
    <div className="flex flex-col">
      <Image
        width={50}
        height={50}
        src={`https://ddragon.leagueoflegends.com/cdn/15.21.1/img/champion/${result.image.full}`}
        alt={""}
      />
      <span>{result.name}</span>
      <span>{result.blurb}</span>
    </div>
  );
};

export default page;
