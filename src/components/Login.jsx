import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import {useNavigate} from "react-router-dom"
import { BASE_URL } from "../utils/constants";

const Login = () => {
    const [emailId, setEmailId] = useState("sahil@gmail.com");
    const [password, setPassword] = useState("Sahil@123");

    const [error , setError] = useState("");

    const dispatch = useDispatch()        
    const navigate = useNavigate()
    const handleLogin = async() => {
        try
        {
            const res= await axios.post(BASE_URL+"/login", {
                emailId,
                password
            },
            {
                withCredentials: true 
            }) // now everythign works good , see have tame login akrsho then tame cookie joi eksho !!!!, comment this to get feel 

            // usedispacthc hook to add daat to your redux store
            dispatch(addUser(res.data.user))
            return navigate("/")
        }
        catch(err) {
            setError(err?.response?.data || "semothign went wrong ")
            // console.log(err);
        }
        // console.log(emailId, password);
    }

    return (
        <div className="flex justify-center my-10">
            <div className="card bg-base-300 w-96 shadow-sm">
                <div className="card-body">
                    <h2 className="card-title justify-center">Login!</h2>
                    <div >

                    <label className="form-control w-full max-w-xs my-2">
                        <div className="label">
                            <span className="label-text">What is your email?</span>
                        </div>
                        <input 
                            type="text" 
                            value={emailId} 
                            className="input input-bordered w-full max-w-xs" 
                            onChange={(e) => {
                                setEmailId(e.target.value);
                            }}
                        />

                    </label>
                    <label className="form-control w-full max-w-xs my-2">
                        <div className="label">
                            <span className="label-text">What is your password?</span>
                        </div>
                        <input 
                            type="password" 
                            value={password}
                            className="input input-bordered w-full max-w-xs" 
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                        />

                    </label>
                    </div>
                    {/* <label className="label">
                        <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                        <a href="#" className="label-text-alt link link-hover">Don't have an account?</a>
                    </label> */}
                    <p className="text-red-500"> {error}</p>
                    <div className="card-actions justify-center m-2">
                        <button className="btn btn-primary "onClick={handleLogin}>Login</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login;