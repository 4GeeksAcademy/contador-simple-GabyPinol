import React from "react";

const Home = (props) => {

	const digits = props.seconds.toString().padStart(6, "0").split("");

	return (
		<div className="bigCounter d-flex justify-content-center align-items-center bg-black text-white py-5 mt-5">

			<div className="digit bg-dark m-1 p-3 rounded display-1">
				<i className="far fa-clock"></i>
			</div>

			{digits.map((num, index) => (
				<div key={index} className="digit bg-dark m-1 p-3 rounded display-1">
					{num}
				</div>
			))}
		</div>
	);
};

export default Home;