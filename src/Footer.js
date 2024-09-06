import React from 'react';
import './Hack.css';

function Footer(){
    return(
        <footer>
            <div className='left'>
               <ul>
                    <li><a href ="#">Contact Us</a></li>
                    <li><a href ="#">Privacy Policy</a></li>
                    <li><a href ="#">Terms and Conditions</a></li>
                    <li><a href ="#">About Us</a></li>
               </ul>       
            </div>
            
            <div className='center'>
                <ul>
                    <li><a href ="#">Contact Us</a> </li>
                    <li><a href ="#">Privacy Policy</a></li>
                    <li> <a href ="#">Terms and Conditions</a> </li>
                    <li><a href ="#">About Us</a></li>
                </ul> 
            </div>

            <div className='right'>
                <ul>
                    <li><a href ="#">Contact Us</a> </li>
                    <li><a href ="#">Privacy Policy</a></li>
                    <li> <a href ="#">Terms and Conditions</a> </li>
                    <li><a href ="#">About Us</a></li>
                </ul>
            </div>
        </footer>
    )
}

export default Footer;
