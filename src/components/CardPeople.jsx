import React from "react"
import { Link } from "react-router-dom"
import useGlobalReducer from "../hooks/useGlobalReducer"


export default function CardPeople({ name, img, uid }) {
    const { store, dispatch } = useGlobalReducer();
    const isFavorite = store.favorites[uid];

    const handleFavorite = () => {
        if (isFavorite) {
            dispatch({
                type: "remove_favorite",
                payload: uid // Para borrar solo necesitamos el ID
            });
        } else {
            dispatch({
                type: "add_favorite",
                // ENVIAMOS AMBOS: El ID para la lógica y el nombre para el Navbar
                payload: { id: uid, name: name }
            });
        }
    };


    return (
        <div className="card">
            <img src={img} className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{name}</h5>
                <p className="card-text"></p>
                <p className="card-text"></p>
                <div className=" d-flex justify-content-between align-items-center">
                    <Link to={`/people/${uid}`} ><button className="btn btn-outline-warning"><span><i className="bi bi-caret-right-fill"></i>Read More</span></button></Link>
                    <button
                    className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
                    onClick={handleFavorite}>❤️</button>



                </div>
            </div>
        </div>
    )
}