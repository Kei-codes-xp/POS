
const IconButton = ({icon, onClick, className}) => {
    
  return (
    <div>
        <button 
            onClick={onClick}
            className={`p-2 rounded-md bg-[oklch(29.3%_0.066_243.157)] text-white hover:bg-[oklch(26.3%_0.066_243.157)] ${className}`}
        >
            {icon}
        </button>
      
    </div>
  )
}

export default IconButton
