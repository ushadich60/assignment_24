
import {changetext} from './../App'


type mytype2 ={

    plcholder:string ,
    width:number ,
    height:number,
    theoffvalue: string | number  | undefined 
}



export function InputField(propsat:mytype2){

    return <>


            <input style={{border:"2px solid black" , width:propsat.width ,height:propsat.height}} type="text" placeholder={propsat.plcholder} onChange={changetext} value={`${propsat.theoffvalue}`} />
            


    </>


}