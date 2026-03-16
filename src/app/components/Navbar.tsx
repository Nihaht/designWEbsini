import { MapPin } from "lucide-react";
import { Link, useLocation } from "react-router";

interface NavbarProps {
  theme?: "dark" | "light";
}

export function Navbar({ theme = "light" }: NavbarProps) {
  const isDark = theme === "dark";
  const location = useLocation();

  const textColor = isDark ? "text-white" : "text-[#262626]";
  const bgColor = isDark
    ? "bg-transparent absolute top-0 w-full z-50 border-none pt-4 pb-4"
    : "bg-white border-b border-gray-200 static w-full z-50 pt-4 pb-4";

  return (
    <nav
      className={`flex items-center justify-between px-8 ${bgColor} bg-[#2f2c2a6b]`}
    >
      <div className="flex items-center space-x-12">
        <Link to="/" className="flex-shrink-0">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/10006-2npXRsibaNIpF5rBqO05Vh14jwCvhG.svg"
            alt="Logo BMW"
            className="w-12 h-12 object-contain"
          />
        </Link>

        {/* Links */}
        <div
          className={`hidden md:flex items-center space-x-8 text-[15px] font-medium tracking-tight ${textColor}`}
        >
          <Link
            to="/modelos"
            className={`hover:opacity-70 transition-opacity pb-1 border-b-2 border-transparent ${
              location.pathname.startsWith("/modelos") &&
              theme === "light"
                ? "border-blue-600"
                : ""
            }`}
          >
            Modelos
          </Link>
          <a
            href="#"
            className="hover:opacity-70 transition-opacity pb-1 border-b-2 border-transparent"
          >
            Cotización & Precio
          </a>
          <a
            href="#"
            className="hover:opacity-70 transition-opacity pb-1 border-b-2 border-transparent"
          >
            Buscar y Comprar
          </a>
          <a
            href="#"
            className="hover:opacity-70 transition-opacity pb-1 border-b-2 border-transparent"
          >
            Más BMW
          </a>
        </div>
      </div>

      <div className={`flex items-center ${textColor}`}>
        <button className="p-2 hover:opacity-70 transition-opacity">
          <MapPin size={22} strokeWidth={1.5} />
        </button>
      </div>
    </nav>
  );
}