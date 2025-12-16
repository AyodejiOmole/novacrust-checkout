import { ArrowLeft } from "lucide-react";

const Header: React.FC<{ title: string; onBack?: () => void }> = ({ title, onBack }) => {
    return (
        <div className="flex items-center justify-center relative py-6 px-4 border-b border-gray-100">
            {onBack && (
                <button
                    onClick={onBack}
                    className="absolute left-4 p-2 hover:bg-gray-50 rounded-lg transition-colors"
                    aria-label="Go back"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-700" />
                </button>
            )}
            <h1 className="text-lg font-semibold text-[#0a2540]">{title}</h1>
        </div>
    );
};

export default Header;