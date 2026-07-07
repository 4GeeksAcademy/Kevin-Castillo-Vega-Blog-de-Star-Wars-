import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";


export const Single = () => {

    const { theId } = useParams();

    const [item, setItem] = useState(null);

    const path = window.location.pathname;


    let type = "";

    if (path.includes("people")) {
        type = "people";
    }

    if (path.includes("planets")) {
        type = "planets";
    }

    if (path.includes("vehicles")) {
        type = "vehicles";
    }


    useEffect(() => {

        const getDetails = async () => {

            const response = await fetch(
                `https://www.swapi.tech/api/${type}/${theId}`
            );

            const data = await response.json();

            setItem(data.result);
        };


        getDetails();

    }, [theId, type]);


    if (!item) {

        return (
            <div className="container mt-5">
                <h2>Loading...</h2>
            </div>
        );

    }


    const properties = item.properties;


    return (

        <div className="container mt-5">

            <div className="card mb-3">

                <div className="row g-0">


                    <div className="col-md-4">

                        <img
                            src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/${type}/${theId}.jpg?raw=true`}
                            className="img-fluid rounded-start"
                            alt={properties.name}
                        />

                    </div>



                    <div className="col-md-8">

                        <div className="card-body">


                            <h1 className="card-title">
                                {properties.name}
                            </h1>


                            <p className="card-text">
                                This is information about {properties.name}.
                            </p>


                            <hr />


                            {
                                Object.entries(properties).map(([key, value]) => (

                                    <p key={key}>
                                        <strong>
                                            {key.replace("_", " ")}:
                                        </strong>{" "}
                                        {value}
                                    </p>

                                ))
                            }



                            <Link 
                                to="/" 
                                className="btn btn-primary"
                            >
                                Back Home
                            </Link>


                        </div>

                    </div>


                </div>

            </div>

        </div>

    );
};