import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Card } from "../components/Card";

export const Home = () => {

    const { store } = useGlobalReducer();


    return (
        <div className="container mt-5">

            <h1 className="text-center mb-5">
                Star Wars Blog
            </h1>


            {/* CHARACTERS */}

            <h2 className="mb-3">
                Characters
            </h2>

            <div className="d-flex overflow-auto mb-5">

                {store.people.map((person) => (

                    <Card
                        key={person.uid}
                        item={person}
                        type="people"
                    />

                ))}

            </div>



            {/* PLANETS */}

            <h2 className="mb-3">
                Planets
            </h2>

            <div className="d-flex overflow-auto mb-5">

                {store.planets.map((planet) => (

                    <Card
                        key={planet.uid}
                        item={planet}
                        type="planets"
                    />

                ))}

            </div>




            {/* VEHICLES */}

            <h2 className="mb-3">
                Vehicles
            </h2>

            <div className="d-flex overflow-auto mb-5">

                {store.vehicles.map((vehicle) => (

                    <Card
                        key={vehicle.uid}
                        item={vehicle}
                        type="vehicles"
                    />

                ))}

            </div>


        </div>
    );
};