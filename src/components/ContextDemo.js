import React, { useContext ,useState} from "react";

var UserDetailsContext = React.createContext();

export default function ContextDemo() {
    console.log("ContextDemo Rendered");
    
  const [count, setCount] = useState(0);
const[userinfo,setuserinfo]=useState(
    {
        UserName:'',
        Emails:''
    }
)

  function handleName(e){
     setuserinfo({
       UserName:e.target.value,
        Emails:userinfo.Emails
     })
  }
  function handleEmails(e){
   setuserinfo({
   UserName: userinfo.UserName,
   Emails: e.target.value
})

  }

  return (
    <UserDetailsContext.Provider value={{...userinfo} }>
      <div className="container mt-5">
        <div className="card shadow-lg p-4">
             <button 
          className="btn btn-primary mb-3"
          onClick={() => setCount(count + 1)}
        >
          Re-render Parent ({count})
        </button>

          <h2 className="text-center text-primary mb-4">
            Context Demo
          </h2>

          <div className="alert alert-info text-center">
            <strong>Name:</strong> {userinfo.UserName}
            <input type="text" onChange={handleName}></input>
            <strong>email
                                                                  
            </strong>
            <input type="text" onChange={handleEmails}></input>
          </div>

          <HeaderComponent />

        </div>
      </div>
    </UserDetailsContext.Provider>
  );
}

function HeaderComponent() {
    console.log("headetDemo Rendered");
  const userinfo = useContext(UserDetailsContext);

  return (
    <div className="card border-success mb-3 p-3">
      <h4 className="text-success">Header Section</h4>
      <p className="mb-2">
        <strong>Email:</strong> {userinfo.Emails}
      </p>

      <NavBarComponent />
    </div>
  );
}

function NavBarComponent() {
console.log("NavBar Rendered");
  const userinfo = useContext(UserDetailsContext);

  return (
    <div className="card border-warning p-3">
      <h5 className="text-warning">Navbar Section</h5>
      <p>
        Shared Email using Context: <strong>{userinfo.Emails}</strong>
      </p>
    </div>
  );
}
