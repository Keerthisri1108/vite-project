import { Fragment } from "react";

const Mapcomp = (props) => {
  let { batch } = props;
  console.log(batch);

  return (
    <>
      <h3>Batchs</h3>
      <ul>
        {batch.map((item, index) => {
          console.log(index, item);

          return (
            <Fragment key={index}>
              <li>{item}</li>
            </Fragment>
          );
        })}
      </ul>
    </>
  );
};
export default Mapcomp;
