import Hero from "./components/hero/hero";
import style from "./home-page.module.css"


function HomePage(){

return( 
<>
<div className={style.home}>
<Hero/>
</div>
<div className={style.piccontainer}>
<img className={style.pic} src="public/Rick_and_Morty_season_2.png" alt="pic"/>
</div>
</>
)

}

export default HomePage