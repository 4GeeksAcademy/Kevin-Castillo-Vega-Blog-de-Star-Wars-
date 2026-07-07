import { useContext, createContext, useReducer, useEffect } from "react";


export const Context = createContext(null);



const initialStore = {

    people: [],
    planets: [],
    vehicles: [],

    favorites: JSON.parse(
        localStorage.getItem("starwars_store")
    )?.favorites || []

};



const reducer = (store, action) => {

    switch(action.type){


        case "set_people":

            return {
                ...store,
                people: action.payload
            };



        case "set_planets":

            return {
                ...store,
                planets: action.payload
            };



        case "set_vehicles":

            return {
                ...store,
                vehicles: action.payload
            };



        case "add_favorite":

            const alreadyFavorite = store.favorites.some(
                (favorite) =>
                    favorite.uid === action.payload.uid &&
                    favorite.type === action.payload.type
            );


            if (alreadyFavorite) {
                return store;
            }



            const newFavorites = [
                ...store.favorites,
                action.payload
            ];



            localStorage.setItem(
                "starwars_store",
                JSON.stringify({
                    favorites: newFavorites
                })
            );



            return {
                ...store,
                favorites: newFavorites
            };





        case "remove_favorite":


            const updatedFavorites = store.favorites.filter(
                (favorite) =>
                    !(
                        favorite.uid === action.payload.uid &&
                        favorite.type === action.payload.type
                    )
            );



            localStorage.setItem(
                "starwars_store",
                JSON.stringify({
                    favorites: updatedFavorites
                })
            );



            return {
                ...store,
                favorites: updatedFavorites
            };





        default:

            return store;

    }

};





export const StoreProvider = ({children}) => {


    const [store, dispatch] = useReducer(
        reducer,
        initialStore
    );



    useEffect(() => {


        fetch("https://www.swapi.tech/api/people")
        .then(res => res.json())
        .then(data => {

            dispatch({
                type: "set_people",
                payload: data.results
            });

        });



        fetch("https://www.swapi.tech/api/planets")
        .then(res => res.json())
        .then(data => {

            dispatch({
                type: "set_planets",
                payload: data.results
            });

        });



        fetch("https://www.swapi.tech/api/vehicles")
        .then(res => res.json())
        .then(data => {

            dispatch({
                type: "set_vehicles",
                payload: data.results
            });

        });


    },[]);




    return (

        <Context.Provider
            value={{
                store,
                dispatch
            }}
        >

            {children}

        </Context.Provider>

    );

};




const useGlobalReducer = () => {

    return useContext(Context);

};


export default useGlobalReducer;