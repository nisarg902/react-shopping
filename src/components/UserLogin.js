
import { useState } from "react"


import { useCookies } from "react-cookie"
export default function UserLogin(){

          const[cookie,setCookie,removeCookie]   = useCookies(["username"])

           const[userDetails,setuserDetails]=useState({
                   userName:'',
                   Password:''
           })      

    function handleUserName(e){
        setuserDetails({
             userName:e.target.value,
             Password:userDetails.Password
        })
    }

    function handleUserPwd(e){
        setuserDetails({
             userName:userDetails.userName,
             Password:e.target.value
        })
    }

    function handleLogin(){
        setCookie("username",userDetails.userName,({
            path:"/",
         expires: new Date(Date.now() + 86400000)


        }))
    }

   function handlesignOut(){
    removeCookie("username", { path: "/" });
    alert("sign out done.");
}

    return(
        <div>
            <h4>user login</h4>
            <dl>
                <dt>User nAME</dt>
                <dd>
                    <input onChange={handleUserName} type="text"/>
                </dd>
                <dt>paswd</dt>
                <dd>
                    <input onChange={handleUserPwd} type="password"/>
                </dd>

                <hr>
                </hr>
                <button onClick={handleLogin}>login</button>
                <button onClick={handlesignOut} className="btn btn-link">signoOut?</button>
                <h5>hello-{cookie.username}</h5>
            </dl>
        </div>
    )
}