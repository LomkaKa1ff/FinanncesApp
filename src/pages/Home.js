import { useNavigate } from "react-router-dom";

function Home () {
    const navigate = useNavigate();

    return (
        <div className="d-flex flex-column align-items-center">
            <h1 className="my-4">Home page</h1>
            <b>Let's track your expenses!</b>
            <p></p>
            <button className="btn btn-primary" onClick={() => navigate("/expenses")}>My Expenses</button>
            <hr/>
            <img
                src="https://w0.peakpx.com/wallpaper/240/580/HD-wallpaper-porsche-porsche-911-gt3-car-porsche-911-sport-car-black-car.jpg"
                alt="beans" width={1480}></img>
        </div>
    )
}

export default Home;