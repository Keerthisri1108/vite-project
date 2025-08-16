const Comp2 = (props) => {
    let { items } = props;

    return (
        <>
            <h3>Items</h3>
            <ul>
                <li>{items[0]}</li>
                <li>{items[1]}</li>
                <li>{items[2]}</li>
                <li>{items[3]}</li>
            </ul>
        </>
    );
}
export default Comp2;