import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

type LoginProps = {
    onLoginSuccess:() => void;
};

function Login({onLoginSuccess}: LoginProps) {
  const[ID, setID] = useState("");
  const[phoneNumber, setphoneNumber] = useState("");
  const[userpassword, setUserPassword] = useState("");
  const[errorMessage, setErrorMessage]= useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  const handleSubmit = async(e:React.FormEvent) =>
  {
    e.preventDefault();
    setErrorMessage("");
    
    try{
        const response = await fetch("https://localhost:7153/api/account/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify({ID,phoneNumber,userpassword}),
        });

        if (response.ok)
        {
            setErrorMessage("response is ok");
            const data = await response.json();
            localStorage.setItem("token", data.token);
            
            onLoginSuccess();
        }
        else{
            setErrorMessage("response is failure");
            setUserPassword("");
            setErrorMessage("");
        }
    }
    catch (error){
        console.error(error);
        setErrorMessage("Error message catch exception: "+JSON.stringify(error));
        setUserPassword("");
        setErrorMessage("");
    }
  }


  return (
    <form onSubmit={handleSubmit}>
        <h3>Login Program has started</h3>

        {errorMessage && (
            <div style={{color:"red", marginBottom:"10px"}}>
                {errorMessage}
            </div>
        )}

        <div>
            <label>ID</label>
            <input type="text" placeholder="ID" value={ID} 
            onChange={e => setID(e.target.value)}/>
        </div>
        <div>
            <label>Phone number</label>
            <input type="text" placeholder="Phone number" value={phoneNumber} 
            onChange={e => setphoneNumber(e.target.value)}/>
        </div>
        <div style={{ position: "relative", width: "250px" }}>
            <label>Password</label>
            <input type={showPassword ? "text" : "password"} placeholder="Password" value={userpassword} 
            onChange={e => setUserPassword(e.target.value)}/>
            
            <span onClick={() => setShowPassword(!showPassword)}>
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </span>
        </div>
        <div>
            <button type="submit">Login</button>
        </div>
    </form>
  )
}

export default Login