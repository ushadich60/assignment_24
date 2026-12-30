import type React from "react";
import './../App.css'

type mytype ={

    children : React.ReactNode ;
}

function Boxi(propsat:mytype){



    return <>
    <article className="cl_mybox">
    {propsat.children}
    </article>
    </>;
}

export default Boxi;
