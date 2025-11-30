const PokemonCard = ({
  numero,
  img,
  imgJuego,
  imgCvg,
  nombre,
  experiencia,
  hp,
  ataque,
  defensa,
  especial,
}) => (
  <div className="poke-card">
    <h3>Número: {numero} - {nombre}</h3>
    <img src={img} alt={nombre} style={{ width: 120, height: 120 }} />

    <div style={{ display: 'flex', justifyContent: 'center', gap: 10, margin: '8px 0' }}>
      <img src={imgJuego} alt="sprite" style={{ width: 48, height: 48 }} />
      <img src={imgCvg} alt="dream world" style={{ width: 48, height: 48 }} />
    </div>

    <p>Exp: {experiencia}</p>
    <p>HP: {hp} | Ataque: {ataque} | Defensa: {defensa} | Esp: {especial}</p>
  </div>
);

export default PokemonCard;
