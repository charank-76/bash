"use client"
import { createContext,
    useContext,useState,
 } from "react";

    const AuthContext = createContext();
    export const AuthProvider=({children})=>{
         const [Name,setName ]= useState("");
          const [Quantity,setQuantity ]= useState("");
        const [email,setEmail ]= useState("");
        const [password,setPassword] = useState("");
       const home = (Name, Quantity) => {
            setName(Name);
            setQuantity(Quantity);
        }
        const login = (email, password) => {
            setEmail(email);
            setPassword(password);
        }

        const logout = () => {
            setEmail("");
            setPassword("");
        }

        return(
            <AuthContext.Provider value={{email,password,home,Name,Quantity,login,logout}}>
                {children}
            </AuthContext.Provider>
        )
    }

    export const useAuth = () =>{ 
        return useContext(AuthContext);}