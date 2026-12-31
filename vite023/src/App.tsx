import { useEffect, useReducer } from 'react'
import './App.css'
import BoxFUll from './componenet____Multi___/box.tsx'
import Inputfull from './Componenets___/input.tsx'
import Buttonat from './Componenets___/buttons.tsx'



type State ={
 usernamevalue:string,
 Rolevalue:string,
 actualpicture:string|undefined ,
 errormessage:string|undefined,
 issaving:boolean ,
 titleee:string


}

type Actions = {
  types: "modifiusername" | "modifirole" | "modifisora" |"removesora" | "save" | "clearsave" ,
  payload:string ,
  payload2?: React.ChangeEvent<HTMLInputElement, HTMLInputElement>  ,
  payloadfile?:File|null
  ,payloadfinal? : Blob | MediaSource
  ,payloadstringi?:string | null

}


let initailstate:State ={
  usernamevalue:"",
  Rolevalue:"",
  actualpicture:undefined
  ,errormessage:undefined 
  ,issaving:false,
  titleee:"profile"
}



const Myreducer =(stati:State , actioni:Actions):State =>{

  if(actioni.types=="modifiusername"){
    return ({...stati , usernamevalue:actioni.payload , titleee:actioni.payload+"   "+stati.issaving});
  }

  if(actioni.types=="modifirole"){
    return ({...stati , Rolevalue:actioni.payload});
  }


  if(actioni.types=="removesora"){
    let actstate = undefined ;
    return ({...stati ,actualpicture:actstate });
  }
  if(actioni.types=="save"){
    stati.issaving=true ;
    
    return ({...stati });
  }

    if(actioni.types=="clearsave"){
    stati.issaving=false ;
    
    return ({...stati });
  }

  if(actioni.types=="modifisora" ){
     const fifi = actioni.payload2?.target.files?.[0];
     if(!fifi){
      stati.errormessage="error";
      return {...stati , errormessage:"error"};
     }
     if(!fifi.type.startsWith("image/")){
      stati.errormessage="file must be picture";
       return {...stati , errormessage:"file must be a  picture"} ;
     }
     if(fifi.size>2000123){
      stati.errormessage="file must <2mb";
      return {...stati,errormessage:"must <2Mb"} ;
     }

     let previewurl = URL.createObjectURL(fifi);


     stati.errormessage="";

    return ({...stati , actualpicture:previewurl});
  }
  return stati ;

}


function App() {



const [state,dispatchi] =useReducer(Myreducer,initailstate) ;

useEffect(()=>{

document.title = state.titleee ;

},[state])

  return (
    <>
    <div className='cl_midline'>
      <BoxFUll>
        <article className='cl_sora'>  {  !state.actualpicture && state.usernamevalue.charAt(0)}
          <p><img src={state.actualpicture} alt="" /></p>
          </article>
          <div><Inputfull placeholder='name' value={state.usernamevalue} onChange={(value) => dispatchi({ types: "modifiusername", payload: value })} width={200} height={50}/></div>
          <div><Inputfull placeholder='Role' value={state.Rolevalue} onChange={(value) => dispatchi({ types: "modifirole", payload: value })} width={200} height={50}/></div>
          <section>
          <input type="file"   onChange={(valuati)=>{ dispatchi({types:"modifisora", payload:"",payload2:valuati })}} />
          <p> {state.errormessage}  </p>

          </section>
          <article style={{display:"flex" ,columnGap:"10px"}}>
            <Buttonat width={130} height={50} placeholder={`${state.issaving? "saving....":"save"} `} functioniii={()=>{
                 dispatchi({types:"save" , payload:""});
                 setTimeout(()=>{
                   
                  dispatchi({types:"clearsave" , payload:""})
                 },2000);
            }}  />
            <Buttonat width={130} height={50} placeholder='RemoveAvatar' functioniii={()=>{

                  dispatchi({types:"removesora" , payload:""})


            } }/>
            <Buttonat width={130} height={50} placeholder='Reset' functioniii={()=>{

              dispatchi({types:"removesora" ,payload:""});
              dispatchi({types:"clearsave" ,payload:""});
              dispatchi({types:"modifirole" ,payload:""});
              dispatchi({types:"modifiusername" ,payload:""});


            }}/>
            
            
            </article>        
      </BoxFUll>
    </div>
    </>
  )
}

export default App
