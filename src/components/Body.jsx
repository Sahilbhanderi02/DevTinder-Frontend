import { Outlet ,useNavigate} from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import{useDispatch ,useSelector} from "react-redux";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import {addUser} from "../utils/userSlice";
import { useEffect } from "react";

const Body=()=>{
    const dispatch = useDispatch(); 
    const navigate = useNavigate();
    // i am already logged in and youo make /profile , / , i dont have to make api call again and again 
    const userData = useSelector((store)=>store.user);
    try{
        if(userData) return ;
        
        // if will check if token is present or not ? , if it is then i will get his profile 
        const fetchUser=async ()=>{
            const user = await axios.get(BASE_URL+"/profile/view",{
                withCredentials:true,
            })
            
            // upadte tyhe store 
            // ena mate dispatch 
            dispatch(addUser(res.data))
            
        }
    }
    catch (err)  // 1 code failure , 2 you are not logged in 
    {
        if(err.status === 401)
        {
            navigate("/login");
        }
        console.log(err);
    }
    useEffect (()=>{
        fetchUser();
    },[]);
    // now see refresh karsho then also user nai jay !!!, only logout karva thi j jase 

    return(
        <div >
            <NavBar/>
            <Outlet/>
            <Footer/>
        </div>
    )
}
export default Body;