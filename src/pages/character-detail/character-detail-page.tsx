import style from "./character-detail-page.module.css"
import { useState , useEffect } from "react"
import { baseUrl } from "../../utils/api"
import { useParams , useNavigate } from "react-router-dom"

import CharacterInfo from "./components/character-info/CharacterInfo"
import CharacterStats from "./components/character-stats/CharacterStats"
import Button from "../../uikit/button/button"




type Character = {
  id: number,
  name: string,
  image: string,
  status: string,
  species: string,
  gender: string,
  origin: { name: string },
  location: { name: string },
};






function CharacterDetailPage(){
const {id}=useParams()
const navigate=useNavigate()
const [isLoading,setIsLoading]=useState<boolean>(false)
const [error,setError]=useState<boolean>(false)
const [character,setCharacter]=useState<Character | null>(null)

const handleClick=()=>{navigate("/characters")}

useEffect (()=>{
 async function fetchDetail() {
try{
setIsLoading(true)
setError(false)
setCharacter(null)


const res=await fetch(`${baseUrl}/${id}`)
if (!res.ok) throw "err"
const result:Character=await res.json()
setCharacter(result)
}
catch(err){
setError(true)
console.log("error")

}

finally{
    setIsLoading(false)
}


}
fetchDetail()

},[id])

return (
    <div className={style.page}>
{isLoading && <p>... Is loading</p> } 
{error && <p>Something went wrong</p>}
{!isLoading && !error && character && (

<div className={style.content}>
<CharacterInfo character={character} />
<CharacterStats character={character}/>

</div>



)}
<div className={style.btnContainer}>
<Button onClick={handleClick} className={style.btn}>Back</Button>
</div>
</div>
)



}


export default CharacterDetailPage