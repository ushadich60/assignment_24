import './App.css'
import Box from './MUlti_component__/Box.tsx'
import {InputField} from './COmponent__/inputfield.tsx'
import { useEffect, useReducer, useState } from 'react';




type mytype3 ={
name5:string,
role:string,
imageUrl:string|undefined,
error:string|null,
hasUnsavedChanges:boolean,
isSaving:boolean


};

type mytype3Actions =
  | { type125: "SET_IMAGE"; payload: string }
  | {
      type125: "SET_FIELD" | "SET_ERROR" | "REMOVE_IMAGE" | "SAVE_SUCCESS" | "RESET";
      payload?: string;
    }
  
let initialstate:mytype3 ={
  name5:"",
  role:"",
  imageUrl:undefined,
  error:null,
  hasUnsavedChanges:false,
  isSaving:false

};


let texttoinput1:string = " " ;

let texttoinput2:string = " " ;

function App() {

  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  function mycompletereducer(offstate:mytype3 ,offaction:mytype3Actions){

    if(offaction.type125=="SAVE_SUCCESS"){
      return {...offstate }

    }else if (offaction.type125=="RESET"){
      return {...offstate }


    }else if(offaction.type125=="REMOVE_IMAGE"){
      return {...offstate }


    }else if(offaction.type125=="SET_ERROR"){
      return {...offstate }


    }else if(offaction.type125=="SET_FIELD"){
      return {...offstate , name5:texttoinput1,role:texttoinput2,hasUnsavedChanges:true}


    }else if(offaction.type125=="SET_IMAGE"){

      return {...offstate , hasUnsavedChanges:true , imageUrl:offaction.payload}


    }
    return offstate;

  }





 let [state,dispatch] = useReducer(mycompletereducer,initialstate) ;

  useEffect(() => {
    const imageUrl = state.imageUrl;
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [state.imageUrl]);


  return (
    <>
    <main className='cl_flex'>
      <Box>
      <section>
        <h1><img src={state.imageUrl} alt="" width={"200px"} height={"200px"} /></h1>
       
        <h1>{state.name5.charAt(0)}</h1>
    
      </section>
      <label htmlFor="">enter name</label>

      <input type="text" onChange={(ex1)=>{
        texttoinput1 =ex1.target.value ;

      }} />
           <label htmlFor="">enter Role</label>

      <input type="text" onChange={(ex2)=>{
        texttoinput2 =ex2.target.value ;

      }} />
          <InputField plcholder='name' width={300} height={30} theoffvalue={state.name5}/>
       <InputField plcholder='Role' width={300} height={30} theoffvalue={state.role}/> 
        <button onClick={()=>{

          dispatch({type125:"SET_FIELD"});

        }}  >Set fields</button>
        <input type="file" accept='image/*' onChange={(ew)=>{
          setSelectedImage(ew.target.files?.[0] ?? null);
        }}/>
        <button onClick={()=>{
          if (selectedImage) {
            dispatch({
              type125:"SET_IMAGE",
              payload:URL.createObjectURL(selectedImage)
            });
          }
        }}>set image</button>
      </Box>
    </main>
    </>
  )
}

export default App
