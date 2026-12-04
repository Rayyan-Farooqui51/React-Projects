import UserContext from "../context/UserContext";
import { useContext } from "react";

function Profile(){

    const {user} = useContext(UserContext);

    if(!user || !user.username){
        return (
            <div>Please Login</div>
        );
    }
    
    return(
        <div>
            welcome {user.username}
        </div>
    );
}

export default Profile