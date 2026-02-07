type ButtonProps = {
  text: string
  onClick?: () => void
  type?: "button" | "submit" | "reset"
  className?: string
}

export default function Button({ text, onClick, type = "button", className }: ButtonProps) {
  return (
    <button className={`btn ${className}`} type={type} onClick={onClick}>
      {text}
    </button>
  )
}
