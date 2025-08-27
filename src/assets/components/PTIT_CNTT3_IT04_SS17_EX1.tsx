import { useState } from "react";

export default function PTIT_CNTT3_IT04_SS17_EX1() {
 
  const [name] = useState("chu van ninh");

  return (
    <div>
      <h2>Họ và tên: {name}</h2>
    </div>
  );
}
