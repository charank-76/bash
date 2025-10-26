"use client"
import {useState,useEffect, use } from "react";
import { useRouter} from "next/navigation";
import { useAuth } from "../contexts/AuthContext";
  

export default function Home() {
  const router = useRouter();
    const {home} = useAuth();
//const searchParams= useSearchParams();
const [Name, setName] = useState("");
const [Quantity, setQuantity] = useState("");

/*useEffect(() => {
  alert(searchParams.get('email'));

  setEmail(searchParams.get('email'));
  setPassword(searchParams.get('password'));
})*/
    //const {email,password} = useAuth();

  // const [email,setEmail ]= useState("");
  // const [password,setPassword] = useState("");

  // useEffect(() => {
  //   setEmail(localStorage.getItem("email")) ;
  //   setPassword(localStorage.getItem("password")) ;
  // })
return(
    <div className="min-h-screen flex justify-center items-center bg-amber-500">
      <div className="bg-white flex flex-col shadow-2xl rounded-2xl p-10  w-[500px]  hover:scale-[1.02]">
        <h1 className="text-3xl font-bold text-center text-amber-700 mb-6">
        Place the Order
        </h1>
           <input
       placeholder="Name"
      
       required={true}
       className="bg-amber-50 border-2 border-gray-300 p-3 my-3 text-black rounded-2xl"
       onChange={(event)=>{
        setName(event.target.value)
       }}/>
     <input
      placeholder="Qunatity"
      type="text"
       required={true}
       className="bg-amber-50 border-2 border-gray-300 p-3 my-3 text-black rounded-2xl"
       onChange={(event)=>{
        setQuantity(event.target.value);  
       }}
     />
     <button className="bg-amber-700 p-3 my-3 text-white w-[200px] mx-auto rounded-2xl"
      onClick={(event)=>{
        console.log(Name);
        console.log( Quantity);

        //localStorage.setItem("email", email);
        //localStorage.setItem("password", password);
       home(Name,Quantity);
       router.push("/order");
      // router.push('/home?email=${email}&password=${password}');
      }
      }>Submit</button>
  </div>
  </div>
)}