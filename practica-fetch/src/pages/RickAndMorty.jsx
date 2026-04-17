import {useState, useEffect} from "react";

import RickAndMorty from '../components/RickAndMorty.jsx';

const RickAndMortys= () => {
    const apiUrl = 'https://rickandmortyapi.com/api/character';//Url de la api
    const [characters, setCharacters] = useState([]); // use state de characters los (elementos)
    const [Loading, setLoading] = useState(true);

    const fetchCharacter = async() =>
    {
        try
        {
            const response = await fetch(apiUrl);
            const data = await response.json();
            setCharacters(Array.isArray(data.results)? data.results :[])
        }
        catch(err)
        {
            console.log("Error fetching characters", err)
        }
        finally
        {
            setLoading(false)
        }
    }

    useEffect(() => {fetchCharacter();}, []);

    return (
        <div>
            <h1 className="text-center text-2xl">Personajes</h1>
            {Loading ? (<p className="text-center"> Cargando...</p> ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols gap-4 p-4">
                {characters.map((character)=>(
                    <RickAndMorty key={character.id} character={character}/>
                ))}
            </div>
            ) }
        </div>
    )

}


export default RickAndMortys;