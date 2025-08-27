import { useState } from "react";

export default function PTIT_CNTT3_IT04_SS17_EX2() {

  const [product] = useState({
    id: 1,
    name: "Laptop Dell",
    price: 15000000,
    quantity: 5,
  });

  return (
    <div>
      <h2>Thông tin sản phẩm</h2>
      <p>id: {product.id}</p>
      <p>Tên sản phẩm: {product.name}</p>
      <p>price:{product.price}</p>
      <p>quantity:{product.quantity}</p>
    </div>
  );
}

