
import { useEffect,useState } from "react";
import Login from './Components/Login'
import PrivateArea from './Components/PrivateArea'
import { BrowserRouter } from "react-router-dom";

function App() {
  const[isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <BrowserRouter>
      {isLoggedIn ? (
        <PrivateArea onLogout={handleLogout} />
      ) : (
        <Login onLoginSuccess={() => setIsLoggedIn(true)} />
      )}
    </BrowserRouter>
    
  )
}

export default App
