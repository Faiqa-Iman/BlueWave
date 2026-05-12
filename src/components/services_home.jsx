import React from "react";
import { handleImageError } from "../utils/imageHandler";
import "./Services_home.css";

export const Service = (props) =>{
    return(
        <div className = "col-sm-6 col-lg-4 text-center animate-card">
            <img src ={props.imgsrc} onError={handleImageError} className="img-fluid mb-3" width="70" alt={props.name}/>
            <h5>{props.name}</h5>
            <p>{props.description}</p>
        </div>
    )
}


export default Service; 
