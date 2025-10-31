import Link from "next/link";

const Header = () => {
  return (
    <>
      <header className="w-full text-xl flex bg-slate-200">
        <Link href={"/main"}>
          <div className=" p-5 ">홍길동</div>
        </Link>
        <Link href={"/main/intro"}>
          <div className=" p-5 ">소개</div>
        </Link>
        <Link href={"/main/portfolio"}>
          <div className=" p-5 ">포트폴리오</div>
        </Link>
        <Link href={"/main/resume"}>
          <div className=" p-5 ">이력</div>
        </Link>
      </header>
    </>
  );
};

export default Header;
