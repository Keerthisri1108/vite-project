const Greeting = (props) => {
    console.log(props);
    
    let { children, name } = props;
    return (
        <>
            <h3>Hello {name},</h3>
            <p>{name} {children}</p>
        </>
    );
}

export default Greeting;