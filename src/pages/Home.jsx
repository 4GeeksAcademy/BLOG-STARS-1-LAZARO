import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()

	return (
		<div className="text-center mt-5">
			<div className="d-flex justify-content-around align-items-center gap-4">

				<div className="d-flex justify-content-between align-items-center">
					<Link to="/vehiculoss">
						<button className="btn btn-outline-warning">
							<i className="bi bi-caret-right-fill"></i> Vehículos
						</button>
					</Link>
				</div>

				<div className="d-flex justify-content-between align-items-center">
					<Link to="/planets">
						<button className="btn btn-outline-warning">
							<i className="bi bi-caret-right-fill"></i> Planetas
						</button>
					</Link>
				</div>

				<div className="d-flex justify-content-between align-items-center">
					<Link to="/people">
						<button className="btn btn-outline-warning">
							<i className="bi bi-caret-right-fill"></i> Personajes
						</button>
					</Link>
				</div>

			</div>
		</div>
	);
}; 