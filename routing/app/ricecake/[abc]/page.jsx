const page = async ({ params }) => {
  const { abc } = await params;
  const menu = ["로제", "치즈", "국물", "짜장"];
  return <div>{menu[abc]} 떡볶이 상세</div>;
};

export default page;
