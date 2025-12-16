import { useState } from "react";
import { Check, Copy } from "lucide-react";

const CopyButton = ({ text }: { text: string }) => {
    const [copied, setCopied] = useState<boolean>(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
    
    return (
        <button
            onClick={handleCopy}
            className={`p-1.5 hover:bg-gray-100 rounded transition-all`}
            aria-label="Copy to Clipboard"
        >
            {
                copied ? <Check className='w-4 h-4 text-green-600'/> : <Copy className="w-4 h-4 text-gray-600"/>
            }
        </button>
    )
}

export default CopyButton;