import { useState } from "react";

export default function PTIT_CNTT3_IT04_SS17_EX5() {
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Nhập nội dung" 
        value={value} 
        onChange={handleChange} 
      />
      <h3>{value}</h3>
    </div>
  );
}
