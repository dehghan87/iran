import style from "./character-grid.module.css"

import Card from "../../../../uikit/card/card"
import { Link } from "react-router-dom"

type Character={
id:number;
name:string;
gender:string;
image:string;}


type Props={items:Character[]}

function CharacterGrid({items}:Props) {




return (
<div  className={style.grid}>
{items.map( (item)=> (
    <div key={item.id}>
        <Link  key={item.id} to={`/characters/${item.id}`} >
        <Card >
<img src={item.image} alt={item.name} className={style.img} />
<h3>{item.name}</h3>
<h6>{item.gender}</h6>

</Card>
</Link>
</div>

))}
</div> 
)}





export default CharacterGrid