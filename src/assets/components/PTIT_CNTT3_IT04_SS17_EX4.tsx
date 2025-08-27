import { useState } from "react";

export default function PTIT_CNTT3_IT04_SS17_EX4() {

  const [show, setShow] = useState(false);

  const toggleTitle = () => {
    setShow(!show);
  };

  return (
    <div>
      <button onClick={toggleTitle}>
        {show ? "Ẩn" : "Hiện"}
      </button>
      {show && <h2>Tiêu đề văn bản</h2>}
    </div>
  );
}
