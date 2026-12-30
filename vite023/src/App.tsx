import './App.css'
import Box from './MUlti_component__/Box.tsx'
import Hero from './assets/html_icon.png'
import {InputField} from './COmponent__/inputfield.tsx'
import { useReducer } from 'react';




type mytype3 ={
name5:string,
role:string,
imageUrl:string|null,
error:string|null,
hasUnsavedChanges:boolean,
isSaving:boolean


};

type mytype3Actions ={

type125 :"SET_FIELD"|"SET_IMAGE"|"SET_ERROR"|"REMOVE_IMAGE"|"SAVE_SUCCESS"|"RESET" ,
 payload? : string
}
  
let initialstate:mytype3 ={
  name5:"",
  role:"",
  imageUrl:null,
  error:null,
  hasUnsavedChanges:false,
  isSaving:false

};


   export function changetext (){



  }



function App() {


  function mycompletereducer(offstate:mytype3 ,offaction:mytype3Actions){

    if(offaction.type125=="SAVE_SUCCESS"){
      console.log(9999);
    }else if (offaction.type125=="RESET"){

    }else if(offaction.type125=="REMOVE_IMAGE"){

    }else if(offaction.type125=="SET_ERROR"){

    }else if(offaction.type125=="SET_FIELD"){
      return {...offstate , name5:offstate.name5+"hadi"}


    }else if(offaction.type125=="SET_IMAGE"){

    }
    return offstate;

  }




 let [state,dispatch] = useReducer(mycompletereducer,initialstate) ;


  return (
    <>
    <main className='cl_flex'>
      <Box>
      <section>
        <img src={Hero} alt="" width={"60px"} height={'60px'}/>
        <p>H</p>
    
      </section>
          <InputField plcholder='name' width={300} height={50} theoffvalue={state.name5}/>
       <InputField plcholder='Role' width={300} height={50} theoffvalue={state.role}/> 
        <h1>{state.name5}</h1>
        <button onClick={()=>{

          dispatch({type125:"SET_FIELD"});

        }}  >check me</button>
        in developping mode
      </Box>
    </main>
    </>
  )
}

export default App
