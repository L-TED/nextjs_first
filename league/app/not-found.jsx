import Link from "next/link";

const Notfouond = () => {
  return (
    <>
      해당 페이지는 없는 페이지 입니다.
      <br />
      <Link href={"/main"}>
        <button className="p-6 bg-blue-300 cursor-pointer">
          챔피언 목록으로 돌아가기
        </button>
      </Link>
    </>
  );
};

export default Notfouond;
