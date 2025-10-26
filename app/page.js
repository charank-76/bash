"use client"
import {useState } from "react"; 
import { useRouter} from "next/navigation";
import { useAuth } from "./contexts/AuthContext";

export default function Login() {
  const {login} = useAuth();

  const [email,setEmail ]= useState("");
  const [password,setPassword] = useState("");
  const router = useRouter();
  return (
    
        <div className="min-h-screen flex justify-center items-center bg-amber-500">
      <div className="bg-white flex flex-col shadow-2xl rounded-2xl p-10  w-[500px]  hover:scale-[1.02]">
        <h1 className="text-3xl font-bold text-center text-amber-700 mb-6">
        Login
        </h1>
           <input
       placeholder="Email"
      
       required={true}
       className="bg-amber-50 border-2 border-gray-300 p-3 my-3 text-black rounded-2xl"
       onChange={(event)=>{
        setEmail(event.target.value)
       }}/>
     <input
      placeholder="Password"
      type="password"
       required={true}
       className="bg-amber-50 border-2 border-gray-300 p-3 my-3 text-black rounded-2xl"
       onChange={(event)=>{
        setPassword(event.target.value);  
       }}
     />
     <button className="bg-amber-700 p-3 my-3 text-white w-[200px] mx-auto rounded-2xl"
      onClick={(event)=>{
        console.log(email);
        console.log( password);

        //localStorage.setItem("email", email);
        //localStorage.setItem("password", password);
       login(email,password);
       router.push("/home");
      // router.push('/home?email=${email}&password=${password}');
      }
      }>Submit</button>
  </div>
  </div>
  );
}