import React from "react";
import productData from "./product.json";
//rafce->shortcut to create a functional component with export

function Product() {
  return (
    <div className="productContainer">
      {productData.map((value) => {
        return (
          <div className="product" key={value.id}>
            <h3 className="productTitle">{value.title}</h3>
            <img src={value.image} className="productImage" alt={value.title} />

            <p className="productPrice">${value.price}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Product;
