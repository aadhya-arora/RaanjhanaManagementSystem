import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { Link } from "react-router-dom";
import './auth.css';
import { useState } from 'react';

function SignUp(){

    const [isActive, setIsActive] = useState(false);

    return(
        <div className="mainBody">
            <div className={`container ${isActive ? "right-panel-active" : ""}`}>

                <div className="form-container sign-up-container">
                    <form className='signUpform'>
                        <h1 className='signUpHeading'>Create Account</h1>

                        <div className="social-container">
                            <Link to="#" className="social">
                                <FontAwesomeIcon icon={faGoogle} />
                            </Link>
                        </div>

                        <span className='options'>
                            or use your email for registration
                        </span>

                        <input type="text" placeholder="Name" className='signupinfo'/>
                        <input type="email" placeholder="Email" className='signupinfo'/>
                        <input type="password" placeholder="Password" className='signupinfo'/>

                        <button className='sign'>Sign Up</button>
                    </form>
                </div>
                <div className="form-container sign-in-container">
                    <form className='signInform'>

                        <h1 className='signUpHeading'>Sign in</h1>

                        <div className="social-container">
                            <Link to="#" className="social">
                                <FontAwesomeIcon icon={faGoogle} />
                            </Link>
                        </div>

                        <span className='options'>or use your account</span>

                        <input type="email" placeholder="Email" className='signupinfo'/>
                        <input type="password" placeholder="Password" className='signupinfo'/>

                        <Link to="#" className='forgot'>Forgot your password?</Link>

                        <button className='sign'>Sign In</button>
                    </form>     
                </div>
                <div className="overlay-container">
                    <div className="overlay">

                        <div className="overlay-panel overlay-left">
                           {/* <p className='intro'>
                           To keep connected with us please login with your personal info
                           </p> */}

                           <button 
                              className="ghost sign"
                              onClick={() => setIsActive(false)}
                           >
                              Sign In
                           </button>
                        </div>

                        <div className="overlay-panel overlay-right">
                            {/* <p className='intro'>
                            Don't have an account?
                            </p> */}

                            <button 
                               className="ghost sign"
                               onClick={() => setIsActive(true)}
                               
                            >
                               Sign Up
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}

export default SignUp;
