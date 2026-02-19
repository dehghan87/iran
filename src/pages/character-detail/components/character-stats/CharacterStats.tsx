
import style from "./character-stats.module.css"

type Character = {
  gender: string;
  origin: { name: string };
  location: { name: string };
};

type Props={character:Character}

function CharacterStats ({character}:Props){

return(
<div className={style.card}>
<h3>States</h3>
<p>Gender:{character.gender}</p>
<p>Origin: {character?.origin?.name}</p>
<p>Location:{character?.location?.name}</p>
</div>



)

}

export default CharacterStats