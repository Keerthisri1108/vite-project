const ComponentC = (props) => {
  let { instrument } = props;
  console.log(props);
  
  return (
    <div>
      <h2>Component C  is received</h2>
      <h3>Playing: {instrument}</h3>
    </div>
  );
};

export default ComponentC;
