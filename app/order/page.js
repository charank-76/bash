"use client";
import { useState,useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
export default function HomePage() {
  
    // const [email, setemail] = useState("");
    // const [password, setpassword] = useState("");

    // useEffect(() => {
    //     setemail(localStorage.getItem("email"));
    //     setpassword(localStorage.getItem("password"));
    // }, []);
    const { email, Name,Quantity } = useAuth();
  return (
  <div className="min-h-screen flex justify-center items-center bg-amber-500">
      <div className="bg-white flex flex-col shadow-2xl text-red-600 font-semibold text-[30px] rounded-2xl p-10 pt-[10px] pb-[10px]  gap-1  hover:scale-[1.02]">
    
       <div className="mb-4 flex flex-row">   
        Your email:<div className="text-blue-800 font-bold">{email}</div> </div>
        <div className="mb-4 flex flex-row">
        Your name:<div className="text-blue-800 font-bold">{Name}</div> </div>
         <div className="mb-4 flex flex-row">
        Your Quantity:<div className="text-blue-800 font-bold">{Quantity}</div> </div>
         </div>
  </div>
  
  );
}