import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import type { LoginData } from '../../utils/types';
import { useLogin } from '../../backend_hooks/useLogin';


export default function LogIn(){
    //username and password is strictly a string
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    //password vsibility, connected to the eye buttons, default is false (password can't be seen)
    const [isVisible, setIsVisible] = useState<boolean>(false);

    //its used for displaying error messages set to false (you shouldnt show an error in the beginning)
    const [showError, setShowError] = useState<boolean>(false);

    //error message may vary thats why we use a useState hook here
    const [errorMessage, setErrorMessage] = useState<string>("");

    //this hook is for logging in the user
    //login: takes the payload, sends it and has onsuccess and onerror handlings
    //isLoggingIn: it may take a while depending the connection, you can make them wait
    //loginError: only throws when an error happens you can use it for several means
    const { login, isLoggingIn, loginError } = useLogin();
  
    //navigation hook of react-router-dom
    const navigate = useNavigate();

    //form submission handling
    const handleSubmit = async (e: React.FormEvent) => {

        //prevents the page from reloading and such redundant actions
        e.preventDefault();

        //just to make sure that the format is right
        const loginPayload:LoginData = {
            username: username,
            password: password,
        };

        //login function call, username and password is sent
        login(loginPayload, {

            //success handler
            onSuccess: (data) => {
                console.log(data); //console log the data if you want, the format is of type LoginResponse
                //navigate to the main page
                navigate('/success'); 
            },
            onError: () => {
                //WIP: will be cleaned and be better
                //determine the message depending on the possibilities
                //first: both emty
                if (username==="" && password===""){setErrorMessage("Lütfen bilgilerinizi giriniz.")}
                //second: username empty
                else if (username==="" && password!==""){setErrorMessage("Lütfen kullanıcı adınızı giriniz.")}
                //third: password empty
                else if (username!=="" && password===""){setErrorMessage("Lütfen şifrenizi giriniz.")}
                //forth: false credentials
                else if (username!=="" && password!==""){setErrorMessage("Kullanıcı adı veya şifre yanlış.")}
                //fifth: any other situation
                else {setErrorMessage("Bir sorun oluştu tekrar deneyiniz.")}

                //call the error message funtion
                showMessage()
                console.log(loginError) //console log the error if you want
            },
        });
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
        // Main Container matching Home Page Gradient
        <div className="relative min-h-screen -mt-20 w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white">
            

            {/* The Login Block - Matches Home Page Card Style */}
            <div className="relative z-10 w-full max-w-2xl px-6">
                <div className="w-full rounded-2xl bg-gray-800/50 backdrop-blur-xl border border-white/10 shadow-2xl px-8 pt-12 pb-16 sm:px-12 sm:pt-14 sm:pb-18">
                    
                    {/* Header Section */}
                    <div className="text-center mb-10">
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.25)]">
                            Log In
                        </h1>
                        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-gray-300">
                            <span className="text-lg">Don't you have an account?</span>
                            <NavLink 
                                to="/signup" 
                                className="text-lg font-semibold text-amber-400 hover:text-amber-300 transition-colors duration-200"
                            >
                                Sign Up Now!
                            </NavLink>
                        </div>
                    </div>

                    {/* Input Form */}
                    <form 
                        className="space-y-6"
                        onSubmit={handleSubmit}
                    >
                        {/* Username Input */}
                        <div className="space-y-3">
                            <label className="block pl-1 text-sm font-medium text-gray-300">Username</label>
                            <input 
                                type="text"
                                className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-5 py-4 text-white placeholder-gray-500 shadow-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all duration-200"
                                placeholder="username"
                                value={username}
                                onChange={(e)=>setUsername(e.target.value)}
                            />
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <label className="block pl-1 text-sm font-medium text-gray-300">Password</label>
                            <div className="relative">
                                <input 
                                    type={isVisible? "text" : "password"}
                                    className="w-full rounded-lg bg-gray-900/60 border border-gray-600 px-5 py-4 text-white placeholder-gray-500 shadow-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 focus:outline-none transition-all duration-200 pr-12"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e)=>setPassword(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={()=>setIsVisible(!isVisible)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                >
                                    {isVisible ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                            <button 
                                type="submit" 
                                disabled={isLoggingIn}
                                className="w-full rounded-lg bg-amber-500 my-4 px-6 py-4 text-lg font-bold text-white shadow-lg shadow-amber-500/20 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isLoggingIn ? "Logging In..." : "Log In"}
                            </button>

                        {/* Error Message */}
                        {loginError && (
                            <div className={`${showError ? "visible" :"invisible"} animate-fadeSlideUp bottom-0 absolute z-20 left-[50%] -translate-x-[50%] rounded-lg bg-rose-500/20 border border-rose-500/50 text-center`}>
                                <p className="text-rose-200 text-md py-2 px-8 font-medium">{errorMessage}</p>
                                <hr className="h-1 bg-rose-200 animate-reveal-from-left-hr w-[80%] ml-[50%] -translate-x-[50%]"/>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

