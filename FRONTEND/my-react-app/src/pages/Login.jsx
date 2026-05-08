import { useState } from 'react';
import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

function Login() {
    
    const navigate = useNavigate();
    const [inputName, nameFun] = useState();
    const [inputPass, passFun] = useState();

    const onsign = (event) => {
        event.preventDefault();
        axios.post('http://localhost:3000/Signup', {
            name: inputName,
            password: inputPass,
        })
        .then(()=>{
            console.log("Run")
            navigate("/Dashboard");
        })
    }
    return (
        <>
            <div className='Login bg-gradient-to-r from-blue-400 to-purple-500'>
                <form onSubmit={onsign} className='bg-gradient-to-r from-blue-400 to-purple-500'>
                    <h2>Login Form</h2>
                    <input type="text" placeholder='Enter User Name' className='input' onChange={(e) => { nameFun(e.target.value) }} name='logname' />
                    <input type="text" placeholder='Enter PassWord' className='input' onChange={(e) => { passFun(e.target.value) }} name='password' />
                    <button type='submit' id='Button'>Login</button>
                    <p>Sign Up?</p>
                </form>
            </div></>
    )
}

export default Login