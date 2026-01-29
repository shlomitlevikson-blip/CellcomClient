import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

function UsersPage() {
  const [ID, setID] = useState("");
  const [FullName, setFullName] = useState("");
  const [PhoneNumber, setPhoneNumber] = useState("");
  const [Address, setAddress] = useState("");
  const [UserPassword, setUserPassword] = useState("");
  const [Error, setError] = useState("");
  const [Success, setSuccess] = useState("");
  const [frmError, setFrmError] = useState<string | null>(null);
  const [showPassword, setShowPassword]=useState(false);

  const token = localStorage.getItem("token");

    if (!token) {
        setFrmError("You are not logged in");
        return;
    }

  const validatePassword = (pwd: string) => {
    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
    return regex.test(pwd);
  };

  const clearForm = async () => {
        setID("");
        setFullName("");
        setPhoneNumber("");
        setAddress("");
        setUserPassword("");
    }

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validatePassword(UserPassword)) {
      setError(
        "Password must be at least 8 characters, include uppercase, lowercase, number and symbol"
      );
      return;
    }

    e.preventDefault();
    
        // reset error
        setFrmError(null);

        if (!ID.trim()) {
            setFrmError("ID is required");
            return;
        }

        if (!FullName.trim()) {
            setFrmError("Full Name is required");
            return;
        }

        if (!PhoneNumber.trim()) {
            setFrmError("PhoneNumber is required");
            return;
        }

        if (!Address.trim()) {
            setFrmError("Address is required");
            return;
        }

        try{
            setFrmError("");
            
            const response = await fetch("https://localhost:7153/api/personalarea/addUser",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    "Authorization": `Bearer ${token}`,
                },
                body:JSON.stringify({ID,FullName,PhoneNumber,Address,UserPassword}),
            });

            if (response.ok)
            {
                setSuccess("Adding user - response is ok");
                setError("");
                clearForm();
            }
            else{
                setError("Adding user - response is failure");
                setSuccess("");
                clearForm();
        
            }
        }
        catch (error){
            console.error(error);
            setError("Addung user - Error message catch exception: "+JSON.stringify(error));
            setSuccess("");
            clearForm();

        }
    };

  return (
    <div>
      <h2>Users Management</h2>

      {Error && <div style={{ color: "red" }}>{Error}</div>}
      {Success && <div style={{ color: "green" }}>{Success}</div>}

      {frmError && (
        <div style={{color:"red", marginBottom:"10px"}}>
            {frmError}
        </div>
        )}

      <form onSubmit={handleAddUser}>
        <div>
          <label>ID</label>
          <input
            value={ID}
            onChange={e => setID(e.target.value)}
          />
        </div>

        <div>
          <label>FullName</label>
          <input
            value={FullName}
            onChange={e => setFullName(e.target.value)}
          />
        </div>

        <div>
          <label>PhoneNumber</label>
          <input
            value={PhoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
          />
        </div>

        <div>
          <label>Address</label>
          <input
            value={Address}
            onChange={e => setAddress(e.target.value)}
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={UserPassword}
            onChange={e => setUserPassword(e.target.value)}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
            </span>
        </div>

        <button type="submit">Add User</button>
      </form>
    </div>
  );
}

export default UsersPage;