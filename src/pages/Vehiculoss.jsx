import { useEffect, useState } from "react"
import CardVehiculos from "../components/CardVehiculos"


export const  Vehiculoss = () => {
    const [vehiculos, setVehiculos]= useState([])
    console.log(vehiculos)
    useEffect(() => {
        fetch("https://www.swapi.tech/api/vehicles")
            .then(res => res.json())
            .then(function (responseAPI) {
                setVehiculos(responseAPI.results)
            })
            .catch(err => console.error(err));
    }, [])
    return (
        <div className="body-vehiculos">
            {vehiculos.map(vehiculo => (
                <CardVehiculos img={`https://raw.githubusercontent.com/tbone849/star-wars-guide/refs/heads/master/build/assets/img/vehicles/${vehiculo.uid}.jpg`}  key={vehiculo.uid} name={vehiculo.name} uid={vehiculo.uid} />
            ))}
        </div>
    )
}