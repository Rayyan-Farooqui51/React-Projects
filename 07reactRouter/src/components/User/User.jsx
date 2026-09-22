import { useParams } from "react-router-dom";

function User(){
    const {id} = useParams();
    return (
        <div className="bg-gray-800 text-white text-3xl p-5 text-center">User: {id}</div>
    );
}

export default User;