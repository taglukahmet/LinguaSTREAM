import { useState, useRef, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useSignup } from "../../backend_hooks/useSignup";
import type { SignupData } from "../../utils/types";
import { FaEye, FaEyeSlash, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

export default function Signup(){
//first group of the input, first_name, last_name and email, strictly string
    const [first_name, setFirstName] = useState<string>("");
    const [last_name, setLastName] = useState<string>("");
    const [email, setEmail] =useState<string>("");

    //second group of the input, username, password and passowrdCheck (repeat), strictly string
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [passwordCheck, setPasswordCheck] = useState<string>("");

    //password and passwordCheck visibility, connected to the eye buttons, default is false (password can't be seen) 
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const [isVisibleCheck, setIsVisibleCheck] = useState<boolean>(false);

    //its used for displaying error messages set to false (you shouldnt show an error in the beginning)
    const [showError, setShowError] = useState<boolean>(false);

    //error message may vary thats why we use a useState hook here
    const [errorMessage, setErrorMessage] = useState<string>("");

    //second part of the form's visibility, initially false (you see the first part at first)
    const [isSecondFormVisible, setIsSecondFormVisible] = useState<boolean>(false);
    
    //this hook is for signing up the user
    //signup: takes the payload, sends it and has onsuccess and onerror handlings
    //isSigningUp: it may take a while depending the connection, you can make them wait
    //signupError: only throws when an error happens you can use it for several means
    const { signup, isSigningUp, signupError} = useSignup();
  
    //navigation hook of react-router-dom
    const navigate = useNavigate();

    //function that checks emails according to the regex below, if you want to accept it unicode, use the one below:
    // regex = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i
    const validateEmail = (email:string) => {
        return email.match(
          /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
    };

    //form submission handling for the first half
    const HandleHalfSubmit = (e: React.FormEvent) => {

        //prevents the page from reloading and such redundant actions
        e.preventDefault();

        //necessary checks before the second part:
        //first: mail validity check
        if (!validateEmail(email)){
            setErrorMessage("Lütfen geçerli bir mail adresi giriniz.");
            showMessage();
        } 
        //second: check first_name
        else if(first_name===""){
            setErrorMessage("Lütfen adınızı giriniz.");
            showMessage();
        }
        //third: check last_name
        else if(last_name===""){
            setErrorMessage("Lütfen soyadınızı giriniz.");
            showMessage();
        }
        //if it passes all of them, continue
        else{
            setIsSecondFormVisible(true);
            setErrorMessage("")
            setShowError(false);
        }  
    };

    //handling the last submit part
    const handleSubmit = async (e: React.FormEvent) => {

        //prevents the page from reloading and such redundant actions
        e.preventDefault();

        //necessary checks and errors
        //first: check username
        if (username===""){
            setErrorMessage("Lütfen kullanıcı adınızı giriniz.");
            showMessage();
        }
        //second: check password
        else if (password===""){
            setErrorMessage("Lütfen şifrenizi giriniz.");
            showMessage();
        }
        //third: for a better password, check for 8 characters at least
        //if you expect better passwords from the user, then addd necessary checks to here
        else if (password!=="" && password.length < 8 ){
            setErrorMessage("Şifreniz en az 8 karakterden oluşmalıdır.");
            showMessage();
        }
        //forth: check if the password and passwordCheck(repeat) are equal
        else if(password !== passwordCheck){
            setErrorMessage("Şifre ile şifre tekrar aynı değil!");
            showMessage();
        } else {

            //after all checks format the data
            const signupdata:SignupData = {
                username: username,
                first_name: first_name,
                last_name: last_name,
                email: email,
                password: password
            }

            //signup function call, all the data are sent
            signup(signupdata, {
                onSuccess: (data) => {
                    console.log(data); // console log the data if you want, the format is of type LoginResponse
                    //navigate to main page
                    navigate("/success");
                },
                onError: () => {
                    //WIP: will be cleaned and be better
                    //call the error message function
                    if (signupError?.message){
                        setErrorMessage(signupError.message);
                        showMessage();
                    }
                    console.log(signupError) //console log the error if you want
                },
            });
        }
    };

    //error message timeout
    const timeoutIdRef = useRef<number | null>(null);
    
    //error message function
    const showMessage = () => {
    
        //in case the error is still displayed, clear it
        if (timeoutIdRef.current) {
            clearTimeout(timeoutIdRef.current);
        }
    
        //let the error be seen
        setShowError(true)
    
        //set the new timer
        timeoutIdRef.current = window.setTimeout(() => {
            setShowError(false); //hide the error after 3 seconds
            timeoutIdRef.current = null; //clear the ref
        }, 3000); //3000 milliseconds = 3 seconds
    };
    
    //clear the timer when it unmounts
    useEffect(() => {
        //clear function return
        return () => {
            if (timeoutIdRef.current) {
                clearTimeout(timeoutIdRef.current);
            }
        };
    }, []); //empty array assures that it will be only called both on mount and unmount
    


    return (
        <div className="relative min-h-screen -mt-20 w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white py-20">
            
            {/* The Signup Block */}
            <div className="relative z-10 w-full max-w-2xl px-6">
                <div className="w-full rounded-2xl bg-gray-800/50 backdrop-blur-xl border border-white/10 shadow-2xl px-8 pt-12 pb-16 sm:px-12 sm:pt-14 sm:pb-18">
                    
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.25)]">
                            Sign Up
                        </h1>
                        <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2 text-gray-300">
                            <span className="text-lg">Do you have an account?</span>
                            <NavLink 
                                to="/login" 
                                className="text-lg font-semibold text-amber-400 hover:text-amber-300 transition-colors duration-200"
                            >
                                Log In Now!
                            </NavLink>
                        </div>
                    </div>

                    {/* Progress Indicator (Optional visual flair) */}
                    <div className="flex justify-center mb-8 gap-2">
                        <div className={`h-1.5 w-12 rounded-full transition-colors duration-300 ${!isSecondFormVisible ? 'bg-amber-500' : 'bg-gray-600'}`}></div>
                        <div className={`h-1.5 w-12 rounded-full transition-colors duration-300 ${isSecondFormVisible ? 'bg-amber-500' : 'bg-gray-600'}`}></div>
                    </div>

                    {/* FORM CONTAINER */}
                    {!isSecondFormVisible ? (
                        // PART 1 FORM
                        <form onSubmit={HandleHalfSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block pl-1 text-sm font-medium text-gray-300">First Name</label>
                                    <input 
                                        type="text"
                                        className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all"
                                        value={first_name}
                                        onChange={(e)=>setFirstName(e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block pl-1 text-sm font-medium text-gray-300">Last Name</label>
                                    <input 
                                        type="text"
                                        className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all"
                                        value={last_name}
                                        onChange={(e)=>setLastName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block pl-1 text-sm font-medium text-gray-300">Email</label>
                                <input 
                                    type="text"
                                    className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all"
                                    value={email}
                                    onChange={(e)=>setEmail(e.target.value)}
                                />
                            </div>

                            <div className="pt-4 flex justify-end gap-4">
                                {showError && (
                                    <div className={`${showError ? "visible" :"invisible"} animate-fadeSlideUp bottom-0 w-max z-20 rounded-lg bg-rose-500/20 border border-rose-500/50 text-center`}>
                                        <p className="text-rose-200 text-md py-2 px-6 font-medium">{errorMessage}</p>
                                        <hr className="h-1 bg-rose-200 animate-reveal-from-left-hr w-[80%] ml-[50%] -translate-x-[50%] translate-y-[100%]"/>
                                    </div>
                                )}
                                <button 
                                    type="submit" 
                                    className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-8 py-3 text-lg font-bold text-white shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all"
                                >
                                    Continue <FaArrowRight/>
                                </button>
                                
                            </div>
                            
                        </form>
                    ) : (
                        // PART 2 FORM
                        <form onSubmit={handleSubmit}>
                            
                            <div className="space-y-2 mb-6">
                                <label className="block pl-1 text-sm font-medium text-gray-300">Username</label>
                                <input 
                                    type="text"
                                    className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all"
                                    value={username}
                                    onChange={(e)=>setUsername(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2 mb-6">
                                <label className="block pl-1 text-sm font-medium text-gray-300">Password</label>
                                <div className="relative">
                                    <input 
                                        type={isVisible? "text" : "password"}
                                        className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all pr-12"
                                        value={password}
                                        onChange={(e)=>setPassword(e.target.value)}
                                    />
                                    <button type="button" onClick={()=>setIsVisible(!isVisible)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                                        {isVisible ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2 mb-6">
                                <label className="block pl-1 text-sm font-medium text-gray-300">Password Repeat</label>
                                <div className="relative">
                                    <input 
                                        type={isVisibleCheck? "text" : "password"}
                                        className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-4 py-3 text-white placeholder-gray-500 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all pr-12"
                                        value={passwordCheck}
                                        onChange={(e)=>setPasswordCheck(e.target.value)}
                                    />
                                    <button type="button" onClick={()=>setIsVisibleCheck(!isVisibleCheck)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                                        {isVisibleCheck ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="pt-6 flex gap-4">
                                <button 
                                    type="button"
                                    onClick={()=>setIsSecondFormVisible(false)}
                                    disabled={isSigningUp}
                                    className="flex-1 inline-flex justify-center items-center gap-2 rounded-lg border border-gray-600 bg-gray-800/50 px-6 py-3 text-lg font-semibold text-gray-300 hover:bg-gray-700 transition-all"
                                >
                                    <FaArrowLeft/> Turn Back
                                </button>

                                <button 
                                    type="submit" 
                                    disabled={isSigningUp}
                                    className="flex-[2] rounded-lg bg-amber-500 px-6 py-3 text-lg font-bold text-white shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all disabled:opacity-70"
                                >
                                    {isSigningUp ? "Signing Up..." : "Sign Up"}
                                </button>
                            </div>
                            {/* Error Display */}
                            {showError && (
                                <div className={`${showError ? "visible" :"invisible"} left-[50%] -translate-x-[50%] animate-fadeSlideUp bottom-0 absolute z-20 rounded-lg bg-rose-500/20 border border-rose-500/50 text-center`}>
                                    <p className="text-rose-200 text-md py-2 px-8 font-medium">{errorMessage}</p>
                                    <hr className="h-1 bg-rose-200 animate-reveal-from-left-hr w-[80%] ml-[50%] -translate-x-[50%]"/>
                                </div>
                            )}
                        </form>
                        
                    )}

                    
                </div>
            </div>
        </div>
    );
};

