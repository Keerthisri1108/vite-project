import { Fragment } from "react";

const Assig_map = (props) => {
  let { car } = props;
  console.log(car);

  return (
    <>
      <h3>Cars</h3>
      <ol>
        {car.map((item, index) => {
          console.log(index, item);
          return (
            <li key={index}>{item}</li>

            
            // A React Fragment (<Fragment>...</Fragment>) lets you group a list of children without adding extra nodes to the DOM.
            // However, in this case, since you are only returning a single <li> for each item, the <Fragment> is not necessary.
            // <Fragment key={index}>
            //   <li>{item}</li>
            // </Fragment>
          );
        })}
      </ol>
    </>
  )
}
export default Assig_map;
