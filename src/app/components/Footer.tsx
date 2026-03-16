export function Footer() {
  return (
    <footer className="bg-[#262626] text-white py-12 px-8 mt-auto">
      <div className="container mx-auto max-w-[1200px] flex flex-col md:flex-row justify-between text-sm opacity-80 font-light">
        <div className="flex flex-col space-y-2 mb-8 md:mb-0">
          <span className="font-semibold text-base mb-2 opacity-100">Contacto</span>
          <a href="#" className="hover:underline">Buscador de Concesionarios</a>
          <a href="#" className="hover:underline">Solicitar Test Drive</a>
          <a href="#" className="hover:underline">Contacto BMW</a>
        </div>
        <div className="flex flex-col space-y-2 mb-8 md:mb-0">
          <span className="font-semibold text-base mb-2 opacity-100">Sobre BMW</span>
          <a href="#" className="hover:underline">BMW Group</a>
          <a href="#" className="hover:underline">Sustentabilidad</a>
          <a href="#" className="hover:underline">BMW Careers</a>
        </div>
        <div className="flex flex-col space-y-2">
          <span className="font-semibold text-base mb-2 opacity-100">Legal</span>
          <a href="#" className="hover:underline">Términos y Condiciones</a>
          <a href="#" className="hover:underline">Política de Privacidad</a>
          <a href="#" className="hover:underline">Aviso Legal</a>
        </div>
      </div>
      <div className="container mx-auto max-w-[1200px] border-t border-gray-600 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
        <p>© BMW AG 2026</p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="#" className="hover:underline">Facebook</a>
          <a href="#" className="hover:underline">Instagram</a>
          <a href="#" className="hover:underline">YouTube</a>
        </div>
      </div>
    </footer>
  );
}
