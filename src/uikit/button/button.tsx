

type Props={
    children:React.ReactNode,
onClick?: () => void,
disabled?:boolean,
className?: string;
 type?: "button" | "submit" | "reset";
}
    


function Button({children,onClick ,disabled =false,className,type="button"}:Props){
return (
<button type={type}  className={className}  onClick={onClick} disabled={disabled}>{children}</button>


)
}

export default Button