


type h1 ={
  placeholder: string
  width: number
  height: number
  value: string
  onChange: (value: string) => void
}


function  Inputfieldi(propsat:h1) {


return( <>

    <input
      type="text"
      value={propsat.value}
      onChange={(event) => propsat.onChange(event.target.value)}
      placeholder={propsat.placeholder}
      style={{ width: propsat.width, height: propsat.height }}
    />


</>

);
}

export default Inputfieldi
