import { useParams } from "react-router";
import { PlaceholderImage } from "../components/PlaceholderImage";

export function ModelDetail() {
  const { id } = useParams();
  
  // Format the ID nicely for display if it's dynamic
  const formattedName = id ? id.toUpperCase() : "X6";

  return (
    <div className="flex flex-col w-full bg-white">
      {/* Secondary Navbar */}
      <div className="w-full border-b border-gray-200 sticky top-0 bg-white z-40 px-8 py-4">
        <div className="flex space-x-8 text-[15px] font-medium max-w-[1400px] mx-auto overflow-x-auto whitespace-nowrap">
           <a href="#descripcion" className="text-[#1C69D4] border-b-2 border-[#1C69D4] pb-[17px] -mb-4">
             Descripción
           </a>
           <a href="#tecnologias" className="text-[#666666] hover:text-[#262626] pb-[17px] -mb-4 border-b-2 border-transparent hover:border-gray-300 transition-colors">
             Tecnologías digitales
           </a>
           <a href="#detalles" className="text-[#666666] hover:text-[#262626] pb-[17px] -mb-4 border-b-2 border-transparent hover:border-gray-300 transition-colors">
             Detalles tecnológicos
           </a>
           <a href="#datos" className="text-[#666666] hover:text-[#262626] pb-[17px] -mb-4 border-b-2 border-transparent hover:border-gray-300 transition-colors">
             Datos técnicos
           </a>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative w-full h-[60vh] md:h-[80vh] bg-[#EAEAEA]">
        <PlaceholderImage 
          text={`[ Imagen Hero de BMW ${formattedName} ]`} 
          aspectRatio="auto" 
          className="absolute inset-0 w-full h-full object-cover" 
        />
        
        {/* Dark Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none"></div>

        {/* Top Text Content */}
        <div className="absolute top-24 left-8 md:left-24 z-10 text-white flex flex-col items-start">
           <h1 className="text-5xl md:text-7xl font-light tracking-wide mb-2 leading-none">
             THE NEW {formattedName}
           </h1>
           <p className="text-xl md:text-2xl font-light opacity-90 tracking-wide">
             NUEVO BMW {formattedName}
           </p>
        </div>

        {/* Bottom Specs Overlay */}
        <div className="absolute bottom-16 left-8 md:left-24 z-10 text-white flex space-x-12 items-end">
            <div className="flex flex-col text-left">
                <span className="text-4xl font-light leading-none mb-2 tracking-wide">530 HP</span>
                <span className="text-sm font-light opacity-90 tracking-wider">Potencia</span>
            </div>
            <div className="flex flex-col text-left border-l border-white/30 pl-12 h-full justify-end pb-[2px]">
                <span className="text-2xl font-light leading-none mb-3 tracking-wide mt-1">Gasolina</span>
                <span className="text-sm font-light opacity-90 tracking-wider">Tipo de combustible</span>
            </div>
        </div>
      </div>

      {/* Content Section Below Hero */}
      <div className="container mx-auto px-8 py-24 max-w-[1400px]">
        <div className="text-center md:text-left flex flex-col items-center">
            <h2 className="text-3xl font-light mb-8 text-[#262626] tracking-wide">
              EL NUEVO BMW {formattedName}
            </h2>
            <div className="w-full max-w-4xl mx-auto h-[400px] border border-gray-200">
               <PlaceholderImage text={`[ Imagen Contenido BMW ${formattedName} ]`} aspectRatio="auto" />
            </div>
        </div>
      </div>
    </div>
  );
}
