import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import {useNavigate} from "react-router-dom"
import { BASE_URL } from "../utils/constants";

const Login = () => {
    const [emailId, setEmailId] = useState("sahil@gmail.com");
    const [password, setPassword] = useState("Sahil@123");

    // const handleLogin = async() => {
    //     // to make an api call we will use a package called axios 
    //     // you can also use basic fetch 
    //     // nodifference 
    //     // npm i axios
    //     try
    //     {
    //         const res= await axios.post("http://localhost:7777/login", {
    //             emailId,
    //             password
    //         })
    //     }
    //     catch(err) {
    //         console.log(err);
    //     }
        // see you will get CORS error 
        // bcz namsatdedev thi nsamatedv.com ma moklta hot to cahalt 
        // aya tame localhost thi bije moklo cho 
        // it is at the browser 
        // remmber postman ma to /login api call cahltu tu ane success kam kartu tu 
        // bcz postman dont bother about cors error 
        // but browser is bother about it 
        // hence we have tot handle it at bakcedn level 
        // NOte : 127.0.0.1 is the localhost ip address
        // aya tame em vicharta hoy ek localhost thi locahost ma to jay che but still cors error ave che 
        // bcz frontend localhost:5173 par che apdu vite nu project ane backend localhost:7777 par apde lakhyu che 
        // port number also MATTER !!

        // Solution at backend level , tya cors install karyu and use karyu as a middleware 

        // Now new problem 
        // tame frotned ma click karsho , login par clikck karsho , then request to success thay jase /login ni 
        // but see application ma jai ne cookies jovo , cookie to chej nai WHY ????
        // unsecured netwrok ma thay , axios will not allow , browser will never set if not using https !!
        // hence we need to whitlist our domain name 
        // hence middleware lakhta time , e orign ma forentend no url lakho , ane credentials true karya jenathi http par pan cookie send kari ekish ane badhu kari ekish 
        // still no working WHY ??
        // bcz axios ni request sathe haji ek configuartion lakhu pade withcredentials : true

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
            console.log(err);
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
                    <div className="card-actions justify-center m-2">
                        <button className="btn btn-primary "onClick={handleLogin}>Login</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login;