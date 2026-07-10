import React, {useState} from 'react';
import{Link,useNavigate} from 'react-router-dom';
import axios from "axios";
import {FaEye, FaEyeSlash} from "react-icons/fa";

const SignUp = () => {
    const navigate= useNavigate();

    const [username,setUsername] = useState("");
    const [email,setEmail] = useState("");
    const [phone,setPhone] = useState("");
    const [password,setPassword] = useState("");
    const [profilePic,setProfilePic] = useState(null);

    const [showPassword,setShowPassword] = useState(false);
    const [strength,setStrength] = useState("");
    const [strengthColor,setStrengthColor] = useState("");

    const [loading,setLoading] = useState(false);
    const [success,setSuccess] = useState("");
    const [error,setError] = useState("");


    const checkPasswordStrength= (value) =>{
        setPassword(value);

        if (value.length < 6) {setStrength("Weak Password")
            setStrengthColor("red");
        }

        else if (value.match(/[A-Z]/) && value.match(/[0-9]/) && value.match(/[@$!%*?&]/) && value.length >=8)
        {
            setStrength("Strong Password");
            setStrengthColor("green");
            
        }
        else {
            setStrength("Medium Secure");
            setStrengthColor("orange");
        }

    };

    const convertToBase64 = (file) =>{
        return new Promise((resolve) => {
            const reader = new FileReader();

            reader.readAsDataURL(file);
            reader.onload = () => { resolve(reader.result)};

        });

    };

    const submit = async (e) => {
        e.preventDefault();

        if (strength==="Weak Password") {
            setError("Please Use a stronger password");
            return;
        }

        setLoading(true);
        setSuccess("");
        setError("");

        try {
            let imageBase64=""

            if(profilePic) {
                imageBase64= await convertToBase64(profilePic);
            }

            const data= new FormData();

            data.append("username",username);
            data.append("email",email);
            data.append("password",password);
            data.append("phone",phone);
            data.append("profilePic",profilePic);

            await axios.post(
                "https://collins.alwaysdata.net/api/signup",data
            );

            const userData= {
                username,
                email,
                phone,
                profilePic:imageBase64
            };

            localStorage.setItem(
                "user",JSON.stringify(userData)

            );

            setSuccess(`Welcome ${username}`);

            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");
            setStrength("");
            setProfilePic(null);



      



        } catch (error) {
            setError(error.message);

            
        } finally{
            setLoading("")
        }
    };








  return (
    <div className='row justify-content-center'>
        <div className='col-md-6 card shadow p-4' id='signup' style={{borderRadius:50}}>
            <p style={{letterSpacing:20}}><b>SIGN UP</b></p>

            <form onSubmit={submit}>
                {success && (
                <div className='alert alert-success'>{success}</div>
                )}

                {error && (
                    <div className='alert alert-danger'>{error}</div>
                )}

                <input type="text" placeholder='Enter username' className='form-control' style={{borderRadius:50}} value={username} onChange={(e)=> setUsername(e.target.value)}/>
                <br />
                <input type="email" value={email} placeholder='Enter email' style={{borderRadius:50}} onChange={(e) => setEmail(e.target.value)} className='form-control'/>
                <br />
                <p><b>SELECT PROFILE PHOTO</b></p>
                <input type="file" accept='image/*' className='form-control text-primary' onChange={(e)=> setProfilePic(e.target.files[0])} />
                <br />
                <div style={{position:"relative"}}>
                    <input type={showPassword ? "text":"password"} value={password} placeholder='Enter Password' onChange={(e)=> checkPasswordStrength(e.target.value)} className='form-control' style={{borderRadius:50}}/>

                    <span onClick={()=>setShowPassword(!showPassword)} style={{top:"50%",transform:"TranslateY(-50%)",right:"10px",position:"absolute", cursor:"pointer"}}>
                        {showPassword? <FaEye/> : <FaEyeSlash/>}


                    </span>
                    



                </div>

                {password && (<small style={{color:strengthColor,fontWeight:"bold"}}>{strength}</small>)}
                <br />
                
                <input type="tel" value={phone} placeholder='Enter Phone' className='form-control' onChange={(e)=>setPhone(e.target.value)} style={{borderRadius:50}}/>
                <br />
                <button className='btn btn-primary form-control' disabled={loading}>
                    {loading? (<><span className='spinner-border spinner-border-sm me-2'></span>Creating new account...</>):success?("success"):("SignUp")}

                </button>
                <br />
                <p><b>Do you have an account already?</b></p> <Link to="/signin">Log In</Link>



                



            </form>

        </div>

    </div>
  )
}

export default SignUp