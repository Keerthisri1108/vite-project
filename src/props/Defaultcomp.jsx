const Defaultcomp =(props) =>{
    console.log(props);
   //let {movie, Actor="To be announced", Rating} = props;

   let {movie, Actor="To be announced ", Rating} = props;

    return(

        <>
        {/* <h2>movie :{movie|| "To be decided"}</h2>
        <h2>actor:{Actor}</h2>
        <h2>Rating:{Rating}/5</h2> */}
        
        <h2>movie :{movie}</h2>
        <h2>actor:{Actor}</h2>
        <h2>Rating:{Rating}/5</h2>
        </>
    )
}
export default Defaultcomp;
