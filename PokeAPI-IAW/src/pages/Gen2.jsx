
import { useEffect, useState } from 'react';
import PokemonCard from '../components/Pokecard';
import NotFoundImg from '../assets/404-error.svg';

const Gen2 = () => {
  const [pokemons, setPokemons] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Gen2 (152-251)
    const ids = [];
    while (ids.length < 10) {
      const id = Math.floor(Math.random() * (251 - 152 + 1)) + 152;
      if (!ids.includes(id)) ids.push(id);
    }

    // Datos de cada Pokémon
    const fetchPokemons = async () => {
      try {
        const arr = [];
        for (const id of ids) {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
          if (!res.ok) throw new Error('Error');
          const data = await res.json();
          arr.push({
            numero: data.id,
            img: data.sprites.front_default,
            imgJuego: data.sprites.front_default,
            imgCvg: data.sprites.front_default,
            nombre: data.name,
            experiencia: data.base_experience,
            hp: data.stats[0].base_stat,
            ataque: data.stats[1].base_stat,
            defensa: data.stats[2].base_stat,
            especial: data.stats[3].base_stat,
          });
        }
        setPokemons(arr);
      } catch {
        setError(true);
      }
    };
    fetchPokemons();
  }, []);

  if (error) return <div style={{ textAlign: 'center' }}><img src={NotFoundImg} alt="404" style={{ width: 200 }} /><p>Error al cargar los Pokémon</p></div>;

  if (!pokemons.length) return <p>Cargando...</p>;

  return (
    <div className="cards-container">
      {pokemons.map(p => <PokemonCard key={p.numero} {...p} />)}
    </div>
  );
};

export default Gen2;
