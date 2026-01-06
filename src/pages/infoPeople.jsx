
import CardinfoPeople from "../components/CardinfoPeople";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"


export const InfoPeople= () =>{
    
    const [descripeople, setDescripeople] = useState(null)
    console.log(descripeople);
    const { uid } = useParams()

    useEffect(function () {
        fetch(`https://www.swapi.tech/api/people/${uid}`)
            .then(res => res.json())
            .then(function (responseAPI) {
                setDescripeople(responseAPI.result.properties)
            })
            .catch(err => console.error(err));
    }, [uid]);
    return (
        <div className="card-descripeople-container">
            {descripeople && (
                <CardinfoPeople
                    img={`https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/characters/${uid}.jpg`}
                    name={descripeople.name}
                    mass={descripeople.mass}
                />
            )}
        </div>
    );
}