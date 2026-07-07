import React from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Navbar = () => {

    const { store, dispatch } = useGlobalReducer();



    const removeFavorite = (favorite) => {

        dispatch({
            type: "remove_favorite",
            payload: favorite
        });

    };



    return (

        <nav className="navbar navbar-dark bg-dark px-4">

            <Link 
                className="navbar-brand"
                to="/"
            >
                Star Wars Blog
            </Link>



            <div className="dropdown">

                <button
                    className="btn btn-warning dropdown-toggle"
                    data-bs-toggle="dropdown"
                >
                    Favorites ({store.favorites.length})
                </button>



                <ul className="dropdown-menu dropdown-menu-end">


                    {
                        store.favorites.length === 0 ? (

                            <li className="dropdown-item">
                                No favorites
                            </li>

                        ) : (


                            store.favorites.map((fav) => (

                                <li 
                                    key={`${fav.type}-${fav.uid}`}
                                    className="dropdown-item d-flex justify-content-between align-items-center"
                                >

                                    <span>
                                        {fav.name}
                                    </span>



                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => removeFavorite(fav)}
                                    >
                                        X
                                    </button>


                                </li>

                            ))

                        )
                    }


                </ul>

            </div>


        </nav>

    );

};