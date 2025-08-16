// class based component

// import React from 'react';

// class Classcomp extends React.Component {
//    render(){
//     return (
//       <div>
//         <h1>Class Component</h1>
//         <p>This is a class-based component in React.</p>
//       </div>
//     );  
//    }


// }
// export default Classcomp

import{ Component } from 'react';
class  Classcomp extends Component {
    render() {
        return (
            <main>
                <h2>Class Component</h2>
                <p>This is a class-based component in React.</p>
            </main>
        );
    }
}
export default Classcomp;