import { useEffect, useReducer } from 'react'
import './App.css'
import BoxFUll from './componenet____Multi___/box.tsx'
import Inputfull from './Componenets___/input.tsx'
import Buttonat from './Componenets___/buttons.tsx'



type StateMainFunc ={
 usernamevalue:string,
 Rolevalue:string,
 actualpicture:string|undefined ,
 errormessage:string|undefined,
 issaving:boolean ,
 hasunsavedchangess:boolean


}

type Actions = {
  types: "modifiusername" | "modifirole" | "modifisora" |"removesora" | "save" |  "endsaving",
  payload:string ,
  payload2?: React.ChangeEvent<HTMLInputElement, HTMLInputElement>  ,
  payloadstringi?:string | null

}


let initailstate:StateMainFunc ={
  usernamevalue:"",
  Rolevalue:"",
  actualpicture:undefined
  ,errormessage:undefined 
  ,issaving:false,
  hasunsavedchangess:false
}



const Myreducer =(stati:StateMainFunc , actioni:Actions):StateMainFunc =>{

  if(actioni.types=="modifiusername"){
    return ({...stati , usernamevalue:actioni.payload ,hasunsavedchangess:true });
  }

  if(actioni.types=="modifirole"){
    return ({...stati , Rolevalue:actioni.payload , hasunsavedchangess:true});
  }


  if(actioni.types=="removesora"){
    let actstate = undefined ;
    return ({...stati ,actualpicture:actstate });
  }
  if(actioni.types=="save"){
    stati.issaving=true ;
    
    return ({...stati });
  }

    if(actioni.types=="endsaving"){
    stati.issaving=false ;
    stati.hasunsavedchangess=false ;
    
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
     stati.hasunsavedchangess=true ;

    return ({...stati , actualpicture:previewurl});
  }
  return stati ;

}


function App() {








const [Thestate,dispatchi] =useReducer(Myreducer,initailstate) ;

















  useEffect(()=>{

    let displaynamed = Thestate.usernamevalue|| "profile";
    let statussss = Thestate.hasunsavedchangess ? "Unsaved" : "Saved" ;

    document.title =`${displaynamed} .. ${statussss}`


  },[Thestate.usernamevalue ,Thestate.hasunsavedchangess])


  useEffect(()=>{
    if(!Thestate.issaving)
      return ;
      const timer_id_cl = setTimeout(() => {
        
    
        dispatchi({types:"endsaving" , payload:""})
      }, 1000);

      return ()=>{
        clearTimeout(timer_id_cl);
      }

  },[Thestate.issaving])



useEffect(()=>{},
[Thestate.errormessage])









  return (
    <>
    <div className='cl_midline'>
      <BoxFUll>
        <article className='cl_sora'>  {  !Thestate.actualpicture && Thestate.usernamevalue.charAt(0).toUpperCase()}
          <p><img src={Thestate.actualpicture} alt="" /></p>
          </article>
          <div><Inputfull placeholder='name' value={Thestate.usernamevalue} onChange={(value) => dispatchi({ types: "modifiusername", payload: value })} width={200} height={50}/></div>
          <div><Inputfull placeholder='Role' value={Thestate.Rolevalue} onChange={(value) => dispatchi({ types: "modifirole", payload: value })} width={200} height={50}/></div>
          <section>
          <input type="file"   onChange={(valuati)=>{ dispatchi({types:"modifisora", payload:"",payload2:valuati })}} />
          <p> {Thestate.errormessage}  </p>

          </section>
          <article style={{display:"flex" ,columnGap:"10px"}}>
            <Buttonat width={130} height={50} placeholder={`${Thestate.issaving? "saving....":"save"} `} functioniii={()=>{
                 dispatchi({types:"save" , payload:""});
            
            }}  />
            <Buttonat width={130} height={50} placeholder='RemoveAvatar' functioniii={()=>{

                  dispatchi({types:"removesora" , payload:""})


            } }/>
            <Buttonat width={130} height={50} placeholder='Reset' functioniii={()=>{

              dispatchi({types:"removesora" ,payload:""});
              dispatchi({types:"endsaving" ,payload:""});
              dispatchi({types:"modifirole" ,payload:""});
              dispatchi({types:"modifiusername" ,payload:""});
              Thestate.errormessage="";
              Thestate.hasunsavedchangess=true;


            }}/>
            
            
            </article>        
      </BoxFUll>
    </div>
    </>
  )
}

export default App
