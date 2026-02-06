import { Link } from "react-router-dom";
import { Cart } from "./Cart.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();
    const favoritesList = Object.keys(store.favorites);

    return (
        <nav className="navbar navbar-expand-lg navbar-custom">
            <div className="container">
                {/* Logo / Home Link */}
                <Link to="/" className="navbar-brand">
                    <img 
                        src="https://pngimg.com/uploads/star_wars_logo/star_wars_logo_PNG34.png" 
                        alt="Star Wars Logo" 
                        height="50" 
                    />
                </Link>

                <div className="d-flex align-items-center">
                    {/* Favoritos Dropdown */}
                    <div className="dropdown me-3">
                        <button
                            className="btn btn-favorites dropdown-toggle d-flex align-items-center"
                            type="button"
                            id="dropdownMenuButton1"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            <i className="bi bi-journal-bookmark-fill me-2"></i>
                            Favoritos
                            <span className="badge bg-warning text-dark ms-2">
                                {favoritesList.length}
                            </span>
                        </button>
                        
                        <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark border-warning" aria-labelledby="dropdownMenuButton1">
                            <li className="dropdown-header text-warning fw-bold">Tus favoritos</li>
                            <li><hr className="dropdown-divider border-secondary" /></li>
                            
                            {favoritesList.length === 0 ? (
                                <li className="dropdown-item text-center text-muted py-3 italic">
                                    No hay favoritos aún
                                </li>
                            ) : (
                                favoritesList.map((id) => (
                                    <li key={id} className="dropdown-item d-flex justify-content-between align-items-center py-2" style={{ minWidth: "250px" }}>
                                        <span className="text-white text-truncate me-3">{store.favorites[id]}</span>
                                        <button 
                                            className="btn btn-sm btn-outline-danger border-0"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                dispatch({ type: "remove_favorite", payload: id });
                                            }}
                                        >
                                            <i className="bi bi-trash3"></i>
                                        🗑️</button>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>

                    <Cart />
                </div>
            </div>
        </nav>
    );
};