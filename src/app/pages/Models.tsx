import { CarCard, CarCardProps } from "../components/CarCard";

const CARS: CarCardProps[] = [
  { id: "x7", name: "BMW X7", fuelType: "Gasolina" },
  { id: "x6", name: "BMW X6", fuelType: "Gasolina" },
  { id: "x6-m", name: "BMW X6 M", fuelType: "Gasolina", isM: true },
  { id: "x6-m60i", name: "BMW X6 M60i xDrive", fuelType: "Gasolina", isM: true },
  
  { id: "x5", name: "BMW X5", fuelType: "Gasolina" },
  { id: "x5-hybrid", name: "BMW X5 Híbrido Enchufable", fuelType: "Híbrido Conectable", isHybrid: true },
  { id: "x5-m", name: "BMW X5 M", fuelType: "Gasolina", isM: true },
  { id: "x5-m60i", name: "BMW X5 M60i xDrive", fuelType: "Gasolina", isM: true },
  
  { id: "x4", name: "BMW X4", fuelType: "Gasolina" },
  { id: "x4-m", name: "BMW X4 M", fuelType: "Gasolina", isM: true },
  { id: "x3", name: "BMW X3", fuelType: "Gasolina", isNew: true },
  { id: "x1", name: "BMW X1", fuelType: "Gasolina", isNew: true },
];

export function Models() {
  return (
    <div className="container mx-auto px-8 py-16 max-w-[1400px]">
      <h1 className="text-4xl font-light mb-12 text-[#262626]">Modelos BMW</h1>
      
      {/* Filter Section */}
      <div className="mb-12">
        <p className="text-sm font-medium text-[#666666] uppercase mb-4 tracking-wider">Filtro</p>
        <div className="flex flex-wrap gap-4 mb-4">
          <button className="flex items-center border border-[#E6E6E6] rounded-sm px-4 py-2 text-sm hover:bg-[#F6F6F6] transition-colors bg-white">
            <span className="mr-2 text-lg leading-none text-[#666666]">+</span> Híbrido Conectable
          </button>
          <button className="flex items-center border border-[#E6E6E6] rounded-sm px-4 py-2 text-sm hover:bg-[#F6F6F6] transition-colors bg-white">
            <span className="mr-2 text-lg leading-none text-[#666666]">+</span> Eléctrico
          </button>
          <button className="flex items-center border border-[#E6E6E6] rounded-sm px-4 py-2 text-sm hover:bg-[#F6F6F6] transition-colors bg-white">
            <span className="mr-2 text-lg leading-none text-[#666666]">+</span> BMW M
          </button>
        </div>
        
        <button className="text-sm font-medium hover:opacity-70 flex items-center mb-8">
           <span className="mr-2 font-bold">{'>'}</span> Mostrar más filtros
        </button>
        
        <div className="text-[15px] font-light text-[#262626] space-y-1">
          <p>52 vehículos encontrados</p>
          <p>Filtros activos: 0</p>
          <p>Filtrados: 52</p>
        </div>
      </div>
      
      {/* Series Filter Bar */}
      <div className="border-t border-b border-[#E6E6E6] py-4 mb-16">
        <div className="flex items-center space-x-8 text-base font-semibold">
           <button className="text-[#262626] border-b-2 border-transparent hover:text-black">X</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">M</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">8</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">7</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">5</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">4</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">3</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">2</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">1</button>
           <button className="text-[#666666] hover:text-[#262626] font-normal">Z4</button>
        </div>
      </div>
      
      {/* X Series Section */}
      <section>
         <h2 className="text-3xl font-light mb-10 text-[#262626]">X</h2>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {CARS.map(car => (
              <CarCard key={car.id} {...car} />
            ))}
         </div>
      </section>
    </div>
  );
}
