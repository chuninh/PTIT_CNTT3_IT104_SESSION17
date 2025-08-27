import { useState } from "react";

export default function PTIT_CNTT3_IT04_SS17_EX6() {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  return (
    <div>
      <textarea
        rows={4}
        cols={50}
        placeholder="Nhập nội dung..."
        value={text}
        onChange={handleChange}
      />
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}
