import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';
import ReCAPTCHA from 'react-google-recaptcha';

const RECAPTCHA_SITE_KEY = '6LcqKKcpAAAAAEMcDKEkzzEA21Ch9oLPXiHk-o4c'; 

function Login() {
    const [userData, setUserData] = useState({ username: '', password: '' });
    const [loginError, setLoginError] = useState('');
    const [captchaToken, setCaptchaToken] = useState('');

    const handleChange = e => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    const onReCAPTCHAChange = token => {
        setCaptchaToken(token);
    };

    const handleSubmit = async e => {
        e.preventDefault();
        const dataWithToken = { ...userData, 'g-recaptcha-response': captchaToken };
      
        if (!captchaToken) {
          setLoginError('Please confirm that you are not a robot.');
          return; 
        }
      
        try {
          const response = await axios.post('http://localhost:8000/token/', dataWithToken);
          if (response.data.error) {
            setLoginError(response.data.error);
          } else {
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
            
            
            window.location.href = '/home';
          }
        } catch (error) {
          console.error('Error logging in:', error);
          setLoginError('Incorrect username or password');
        }
      };
      

    return (
        <div className="login-container">
            <div className="login-logo">
                <img src="/logo/Fashionova-logos_white.png" alt="Fashionova" />
            </div>
            <div className="login-form">
                {loginError && <div className="login-error">{loginError}</div>}
                <h2>Login to your account</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
                    <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
                    <ReCAPTCHA sitekey={RECAPTCHA_SITE_KEY} onChange={onReCAPTCHAChange} />
                    <button type="submit">Login</button>
                </form>
                <p className="register-link">
                    Don't have an account?
                    <a href="/register"> Sign up</a>
                </p>
            </div>
        </div>
    );
}

export default Login;
