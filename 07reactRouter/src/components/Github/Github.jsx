import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function GitHub(){

    const data = useLoaderData();

    // const [data, setData] = useState([]);

    // useEffect(() => {
    //     fetch("https://api.github.com/users/rayyan-farooqui51")
    //     .then((res) => res.json())
    //     .then((res) => setData(res))
    // },[])


    

    return (
        <div className="flex gap-1.5 flex-col justify-center items-center bg-gray-800 text-white p-5 text-center text-3xl">
                Github followers: {data.followers}
        </div>
    );
}

export default GitHub;

export const githubInfoLoader = async () => {
    const response = await fetch("https://api.github.com/users/hiteshchoudhary")
    return response.json();
}