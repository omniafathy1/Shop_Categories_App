import React from "react";
import "./NewsLetters.css"

const NewsLetters = ()=>{
    return(
        <div className="newsletters">
        <h1>Get Exclusive Ofeers On your Email</h1>
        <p>Subscribe To our newletter and stay updated</p>
        <div>
            <input type= 'email' placeholder="Your Email Id"/>
            <button>Subscribe</button>
        </div>
        </div>
    )
}
export default NewsLetters;