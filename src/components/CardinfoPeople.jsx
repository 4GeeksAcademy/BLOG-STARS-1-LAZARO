import React from "react";
import { Link } from "react-router-dom";


export default function CardinfoPeople({ img, name, uid, mass, films}) {
    return (
        <div className="card-descripcion btn btn-light  text-dark  ms-4 w-25 text-center" >
            <img src={img} className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{name}</h5>
                <p> mass:{mass}</p>
            </div>
            <div className="card-body">
                <Link to="/people" className="card-link">Atras</Link>
            </div>
        </div>
    )
}