import Link from "next/link";

export default function Home() {
  return (
    <>
      <div>league of legends</div>
      <Link href={"/main"}>Main page</Link>
    </>
  );
}
