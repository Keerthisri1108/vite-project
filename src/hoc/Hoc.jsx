
import { useState } from "react";

const Hoc = (WrapperComp) => {
  return function comp() {
    let [price, setPrice] = useState(20);
    let incPrice = () => setPrice(price + 40);

    return <WrapperComp price={price} incPrice={incPrice} />;
  };
};

export default Hoc;
