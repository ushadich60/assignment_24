


type h13 ={

 placeholder : string
,
width:number,
height:number
,functioniii:   React.MouseEventHandler<HTMLButtonElement> | undefined
}


function  Buttoni(propsat:h13) {


return( <>

    <button style={{width:propsat.width, height:propsat.height}}   onClick={propsat.functioniii} >{propsat.placeholder}</button>

</>

);
}

export default Buttoni
