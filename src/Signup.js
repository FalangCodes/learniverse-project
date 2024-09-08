import React from 'react';
import Hack from './Hack'
import './Signup.css'

function Signup() {
  return (
    <div>
        <Hack />
        
        <div className="signup-container">

            <form className="signup-form">
              
                <h2>Sign Up</h2>

                <label htmlFor="first-name">First Name</label>
                <input type="text" id="first-name" name="first-name" required />

                <label htmlFor="last-name">Last Name</label>
                <input type="text" id="last-name" name="last-name" required />

                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" required placeholder="e.g., +1234567890" />

                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />

                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" required />

                <label htmlFor="confirm-password">Confirm Password</label>
                <input type="password" id="confirm-password" name="confirm-password" required />

                <div className="terms">
                <input type="checkbox" id="terms" name="terms" required />
                <label htmlFor="terms">I agree to the <a href="#">Terms and Conditions</a></label>
                </div>

                <button type="submit">Sign Up</button>

                <p className="btn-or">or</p>

                <button type="button" className="confirm-btn">Sign Up with Google</button>
            </form>
        </div>
    </div>
  );
}

export default Signup;
