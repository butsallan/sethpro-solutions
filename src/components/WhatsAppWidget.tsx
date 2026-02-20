import { MessageCircle } from "lucide-react";

export default function WhatsAppWidget() {
    return (
        <a
            href="https://wa.me/256781052667"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center gap-3"
            aria-label="Contact us on WhatsApp"
        >
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap">
                Chat with an Expert
            </span>
            <MessageCircle className="w-8 h-8 fill-current" />
        </a>
    );
}
