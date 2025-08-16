import ComponentB from "./ComponentB";
const ComponentA = (props) => {
  let instrument= "Guitar";
  return (
    <div>
      <h2>Component A is having</h2>
      <ComponentB instrument={instrument} />
    </div>
  );
};

export default ComponentA;
