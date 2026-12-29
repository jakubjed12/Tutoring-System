import { useEffect } from "react";
import './Toast.css'

function Toast({msg, type, onClose}){


    useEffect(() => {
        if (!msg){
            return;
        }
        if (type !== "success" && type !== "error"){
            return;
        }
        const timer = setTimeout(() => onClose?.(), 3500);

        return () => {
            clearTimeout(timer);
        }
    },[msg, type, onClose])

    if (!msg || (type !== "success" && type !== "error")){
        return null;
    }

    return(
        <div className="toast-box">
            <p>{msg}</p>
            <button type="button" onClick={onClose}>X</button>
        </div>
    )

}

export default Toast;