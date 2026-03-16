import { Plus } from "lucide-react";
import { Link } from "react-router";

export interface CarCardProps {
  id: string;
  name: string;
  fuelType: string;
  isM?: boolean;
  isHybrid?: boolean;
  isNew?: boolean;
}

export function CarCard({ id, name, fuelType, isM, isHybrid, isNew }: CarCardProps) {
  return (
    <div className="flex flex-col relative group cursor-pointer hover:opacity-90 transition-opacity">
      <Link to={`/modelos/${id}`} className="flex flex-col flex-1">
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F6F6] mb-4">
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="flex flex-col items-center justify-center text-[#757575] w-full h-full p-4">
                 <div className="w-full max-w-[80%] aspect-[2/1] bg-gray-300 rounded-sm flex items-center justify-center shadow-inner">
                    <span className="text-sm font-medium opacity-60">Auto</span>
                 </div>
                 <span className="text-xs font-medium tracking-wide mt-2 opacity-80">[ Imagen de {name} ]</span>
            </div>
          </div>

          {/* New Badge */}
          {isNew && (
             <div className="absolute bottom-0 right-0 bg-[#404040] text-white text-[10px] px-2 py-[2px] font-semibold tracking-wider z-10">
                Nuevo
             </div>
          )}
        </div>

        {/* Badges Row (M, Hybrid) */}
        <div className="flex items-center h-6 mb-2 space-x-2">
            {isHybrid && (
                <div className="w-6 h-6 border-2 border-[#1C69D4] text-[#1C69D4] rounded-full flex items-center justify-center">
                    <Plus size={14} strokeWidth={3} />
                </div>
            )}
            {isM && (
               <div className="flex text-lg font-bold italic tracking-tighter items-end space-x-[2px] mb-1">
                   <div className="bg-[#66C2FF] w-[6px] h-[10px] skew-x-[-15deg]"></div>
                   <div className="bg-[#003399] w-[6px] h-[10px] skew-x-[-15deg]"></div>
                   <div className="bg-[#E60000] w-[6px] h-[10px] skew-x-[-15deg]"></div>
                   <span className="text-gray-800 ml-1 leading-none text-base italic font-bold">M</span>
               </div>
            )}
        </div>

        {/* Text */}
        <h3 className="text-[17px] font-medium text-[#262626] leading-tight mb-1">{name}</h3>
        <p className="text-[15px] text-[#666666] font-light">{fuelType}</p>
      </Link>
    </div>
  );
}
