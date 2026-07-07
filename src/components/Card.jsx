import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Card = ({ item, type }) => {


    const { dispatch } = useGlobalReducer();



    return (

        <div 
            className="me-3"
            style={{ minWidth: "250px" }}
        >

            <div className="card h-100">


                <img
                    src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/${type}/${item.uid}.jpg?raw=true`}
                    className="card-img-top"
                    alt={item.name}
                />



                <div className="card-body">


                    <h5 className="card-title">
                        {item.name}
                    </h5>



                    <p className="card-text">
                        Star Wars {type.slice(0, -1)}
                    </p>



                    <div className="d-flex justify-content-between">


                        <Link
                            to={`/${type}/${item.uid}`}
                            className="btn btn-primary"
                        >
                            Details
                        </Link>



                        <button
                            className="btn btn-warning"
                            onClick={() =>
                                dispatch({
                                    type: "add_favorite",
                                    payload: {
                                        uid: item.uid,
                                        name: item.name,
                                        type: type
                                    }
                                })
                            }
                        >
                            ❤️
                        </button>



                    </div>


                </div>


            </div>


        </div>

    );
};