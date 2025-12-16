import { Loader2 } from "lucide-react"

interface ButtonProps {
    isLoading?: boolean
    disabled?: boolean
    type?: "button" | "submit"
    children: React.ReactNode
    onClick?: () => void
}

const Button: React.FC<ButtonProps> = ({ isLoading = false, disabled = false, type, children, onClick }) => {
    return (
        <button
            type={type}
            disabled={disabled || isLoading}
            onClick={onClick}
            className={`w-full py-4 px-6 rounded-[30px] font-medium text-base transition-all flex items-center justify-center gap-2 bg-[#013941] text-white hover:bg-[#013941]-500 active:bg-[#013941] disabled:bg-gray-300 disabled:cursor-not-allowed`}
        >
            { isLoading && <Loader2 className="w-4 h-4 animate-spin"/> }
            { children }
        </button>
    )
}

export default Button;