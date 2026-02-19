import style from "./input.module.css"

type props={
    value:string;
    onChange:(e:React.ChangeEvent<HTMLInputElement>) => void ;
    placeholder?:string;
}

function Input({value , onChange, placeholder}:props) {

    
    return (
<input className={style.input} value={value} onChange={onChange} placeholder={placeholder}/>
)


}

 export default Input