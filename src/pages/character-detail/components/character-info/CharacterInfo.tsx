

import style from "./character-info.module.css"



type Character = {
  name: string;
  image: string;
  status: string;
  species: string;
};

type Props={character:Character}

function CharacterInfo({character}:Props){

return(
<div className={style.card}>
<img src={character.image} alt={character.name}/>
<h2>{character.name}</h2>
<p>{character.species} . {character.status}</p>



</div>



)

}

export default CharacterInfo