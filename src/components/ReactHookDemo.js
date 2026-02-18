import { useEffect, useState } from "react"
 
export default function ReactHookDemo(){
    const[msg,setmsg]=useState()

    function handlesuccess(){
        setmsg(<SuccessComponent />)
    }
    function handleerror() {
        setmsg(<ErrorComponent/>)
        
    }
 

    return(
        <div>
            <button onClick={handlesuccess}>succcess</button>
            <button onClick={handleerror}>error</button>
            <div>
                <h3>{msg}</h3>
            </div>

        </div>
    )
}

function SuccessComponent(){
      useEffect(()=>{
          alert("success mount");
          return(()=>{
            alert("succcess unmount");
            
          })
          
          
      },[])

    return(
        <div>
            <h3>Data saved successfully!</h3>
        </div>
    )
}
function ErrorComponent(){
      useEffect(()=>{
          alert("Error mount");
          return(()=>{
            alert("Error unmount");
          })
      },[])

    return(
        <div>
            <h3>HELLO</h3>
        </div>
    )
}
