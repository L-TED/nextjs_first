"use client"; // 없을 시 state가 실행되지 않음
import Link from "next/link";
import { useState } from "react";

const GetBack = () => {
  const [count, setCount] = useState(0);
  return (
    <>
      <br />
      <Link className="p-6 cursor-pointer bg-emerald-200" href={"/"}>
        메인 페이지로 돌아가기
      </Link>
      <button
        onClick={() => {
          setCount((prev) => prev + 1);
        }}
        className="p-4 cursor-pointer bg-slate-200"
      >
        {count}
      </button>
    </>
  );
};

export default GetBack;
