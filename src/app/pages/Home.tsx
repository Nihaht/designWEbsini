import { PlaceholderImage } from "../components/PlaceholderImage";
import { Button } from "../components/Button";

export function Home() {
  return (
    <div className="flex flex-col flex-1 relative w-full h-screen bg-black overflow-hidden">
      {/* Background Placeholder */}
      <div className="absolute inset-0 z-0">
        <PlaceholderImage
          text="[ Imagen de BMW Vision Neue Klasse X ]"
          aspectRatio="auto"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay to ensure text readability like the original screenshot */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent pointer-events-none z-10">
          <img src="https://cdn.ferrari.com/cms/network/media/img/resize/685e9f389f42e90021e22970-ferrari-amalfi-social-card-intro?width=1200"></img>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 flex flex-col justify-center h-full px-8 md:px-16 lg:px-24 pt-20 text-white w-full max-w-[1200px] mx-auto text-left">
        <h2 className="text-sm md:text-base font-semibold tracking-wider mb-2 opacity-90">
          BMW VISION NEUE KLASSE
        </h2>
        <h1 className="text-[120px] md:text-[180px] leading-none font-light mb-4 text-white font-serif tracking-tighter text-[#ffffff]">X</h1>
        <p className="text-2xl md:text-3xl font-light tracking-wide mb-8 opacity-90">
          LA NUEVA ERA «X».
        </p>
        <div className="flex justify-start">
          <Button
            variant="primary"
            className="px-8 py-3 text-base min-w-[200px]"
          >
            Más información
          </Button>
        </div>
      </div>
    </div>
  );
}