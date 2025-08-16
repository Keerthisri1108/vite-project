import ComponentC from "./ComponentC";

const ComponentB = (props) => {
  let { instrument } = props;
   console.log(props);
  return (
    <div>
      <h2>Component B is transferring</h2>
      <ComponentC instrument={instrument} />
    </div>
  );
};

export default ComponentB;
