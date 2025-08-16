// import Anonymous from "./Anoymous";
// import Authenticated from "./Authenticated";

const ConditionalRendering = () => {
  let online = true;
  let city = "Chennai";
  let age = 20;

  //!redering based on condition
  // return(
  //   <>
  //   {/* <h2>Conditional Rendering</h2> */}
  //     {online ? <Authenticated /> : <Anonymous />}
  //   </>
  // )

  //!short-circuiting
  // return(
  //   <>
  //   <h2>{age>18 && "Eligiable to vote"}</h2>
  //   </>
  // )

  //!switch case

  // switch (online) {
  //   case false:
  //     return <h2>You are in Offline</h2>;
  //   case true:
   
  //     switch (city) {
  //       case "Chennai":
  //         return <h2> Chennai is in Tamil Nadu </h2>;
  //       case "Bangalore":
  //         return <h2> Bangalore is in Karnataka </h2>;
  //       case "Delhi":
  //         return <h2> Delhi is in Delhi </h2>;
  //       default:
  //         return (
  //           <>
  //             <h2> No city is matching </h2>
  //           </>
  //         );
  //     }
  //   default:
  //     return "You are Unavailable";
  // }

  // if (!online) {

  //   return <h2> You are Offline </h2>;
  // }
  //  switch (city) {
  //         case "Chennai":
  //           return <h2> Chennai is in Tamil Nadu </h2>;
  //         case "Bangalore":
  //           return <h2> Bangalore is in Karnataka </h2>;
  //         case "Delhi":
  //           return <h2> Delhi is in Delhi </h2>;
  //         default:
  //           return (
  //             <>
  //               <h2> No city is matching </h2>
  //             </>
  //           );

  //       }

  // //switch (city) {
  //   case "Chennai":
  //     return <h2> Chennai is in Tamil Nadu </h2>;
  //   case "Bangalore":
  //     return <h2> Bangalore is in Karnataka </h2>;
  //   case "Delhi":
  //     return <h2> Delhi is in Delhi </h2>;
  //   default:
  //     return (
  //       <>
  //         <h2> No city is matching </h2>
  //       </>
  //     );
  // }

  //!if-else ladder

  //   if (city == "Chennai") {
  //     return (
  //       <h2>Person is from Chennai</h2>
  //     );
  //   } else if (city == "Bangalore") {
  //     return (
  //         <h2>Person is from Bangalore</h2>
  //     );
  //   } else if (city == "Delhi") {
  //     return (
  //       <h2>Person is from Delhi</h2>
  //     );
  //   } else {
  //     return (
  //       <>
  //         <h2>No city is matching</h2>
  //         <h2>Person is from {city}</h2>
  //       </>
  //     );
  //   }

  //!if -else
  // if (online) {
  //     return(
  //         <h2>Person is Online</h2>
  //     )

  // } else {
  //     return(
  //         <h2>Person is Offline</h2>
  //     )

  // }

  //!Terninary Operator
  //   return (
  //     <>
  //       <h2>{online ? "Person is Online" : "Person is Offline"}</h2>
  //     </>
  //   );
};
export default ConditionalRendering;
