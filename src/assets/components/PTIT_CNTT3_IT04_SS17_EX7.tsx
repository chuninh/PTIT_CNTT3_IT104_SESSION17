import { useState } from "react";

export default function PTIT_CNTT3_IT04_SS17_EX7() {
  const [city, setCity] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };

  return (
    <div>
      <label htmlFor="city">Thành phố: </label>
      <select id="city" value={city} onChange={handleChange}>
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hà Nam">Hà Nam</option>
        <option value="Ninh Bình">Ninh Bình</option>
        <option value="Thanh Hóa">Thanh Hóa</option>
        <option value="Nghệ An">Nghệ An</option>
      </select>

      {city && (
        <p style={{ marginTop: "20px" }}>
          Thành phố: <b>{city}</b>
        </p>
      )}
    </div>
  );
}
