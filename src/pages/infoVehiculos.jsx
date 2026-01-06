
import CardinfoVehiculos from "../components/CardinfoVehiculos";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"


export const InfoVehiculos= () =>{
    
    const [biovehiculos, setBiovehiculos] = useState(null)
    console.log(biovehiculos);
    const { uid } = useParams()

    useEffect(function () {
        fetch(`https://www.swapi.tech/api/vehicles/${uid}`)
            .then(res => res.json())
            .then(function (responseAPI) {
                setBiovehiculos(responseAPI.result.properties)
            })
            .catch(err => console.error(err));
    }, [uid]);
    return (
        <div className="card-biovehiculos-container">
            {biovehiculos && (
                <CardinfoVehiculos
                    img={`https://raw.githubusercontent.com/tbone849/star-wars-guide/refs/heads/master/build/assets/img/vehicles/${uid}.jpg`}
                    name={biovehiculos.name}
                    model={biovehiculos.model}
                    crew={biovehiculos.crew}
                />
            )}
        </div>
    );
}