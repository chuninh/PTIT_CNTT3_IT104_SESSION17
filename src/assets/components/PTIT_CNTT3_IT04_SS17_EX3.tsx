import { useState } from "react";

export default function PTIT_CNTT3_IT04_SS17_EX3() {

  const [color, setColor] = useState("black");

  const changeTextColor = () => {
    setColor(color === "black" ? "red" : "black");
  };

  return (
    <div>
      <h2 style={{ color: color }}>Tiêu đề văn bản</h2>
      <button onClick={changeTextColor}>Thay đổi màu</button>
    </div>
  );
}
