
import style from "./card.module.css"

type Props={
    children:React.ReactNode,
}


function Card({children}:Props) {

return <div className={style.card}>{children}</div>

}

export default Card