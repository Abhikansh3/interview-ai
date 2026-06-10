import { useState } from "react";
import "../../styles/globals.css"
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { toast } from "sonner"
import axios from "axios" 
import { BACKEND_URL } from "@/lib/config";

export function Form(){
    const [github , setGithub] = useState("")

async function onSubmit(){
    if(!github){
        toast("Please Provide valid Linkedin and github URLs")
        return;
    }
    await axios.post(`${BACKEND_URL}/api/v1/pre-interview` ,{
        github
    })
}

  return (<div className="h-screen w-screen flex justify-center items-center">
<div >
<div>
  <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
Ai Interview KickStart
    </h2>
    </div>
  <div className='p-2'>
    <Input type="text"  placeholder='Github URL' onChange={e => setGithub(e.target.value)}/>
  </div>
   <div className='flex justify-center p-2'>
    <Button onClick={onSubmit}> Start Interview</Button>  
   </div>
</div>
</div>)
}

export default Form;