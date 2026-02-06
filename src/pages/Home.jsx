import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	return (
		<div className="container mt-5">
			<h1 className="text-center mb-5 text-warning" style={{ fontFamily: 'Star Jedi, sans-serif' }}>
				EXPLORE THE GALAXY
			</h1>

			<div className="row g-4">
				{/* Vehículos */}
				<div className="col-md-4">
					<Link to="/vehiculoss" className="text-decoration-none">
						<div className="category-card v-card d-flex align-items-center justify-content-center">
							<h3 className="text-white">VEHICULOS</h3>
						</div>
					</Link>
				</div>

				{/* Planetas */}
				<div className="col-md-4">
					<Link to="/planets" className="text-decoration-none">
						<div className="category-card p-card d-flex align-items-center justify-content-center">
							<h3 className="text-white">PLANETAS</h3>
						</div>
					</Link>
				</div>

				{/* Personajes */}
				<div className="col-md-4">
					<Link to="/people" className="text-decoration-none">
						<div className="category-card h-card d-flex align-items-center justify-content-center">
							<h3 className="text-white">PERSONAJES</h3>
						</div>
					</Link>
				</div>
			</div>
		</div>
	);
}; 