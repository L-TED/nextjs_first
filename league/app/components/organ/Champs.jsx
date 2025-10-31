import Link from "next/link";
import Card from "../mole/Card";
import { champions } from "@/champs.js";

const Champs = ({ id, src, name }) => {
  const objChamps = Object.values(champions.data);

  return (
    <section className="grid grid-cols-6 gap-3 bg-indigo-100">
      {objChamps.map((v, i) => (
        <Link key={i} href={`/champsInfo/${v.key}`}>
          <Card src={v.image.full} text={v.name} />
        </Link>
      ))}
    </section>
  );
};

export default Champs;
