import { appPromoBannerData, assets } from "../../assets/assets";
import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router-dom";

export function AppPromoBanner() {
  return (
    <section className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-16 my-14 bg-app-green rounded-3xl overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-neutral-950 via-app-orange to-app-gold" aria-hidden="true" />

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 xl:px-4">
        {/* Left site content */}
        <div className="text-center md:text-left">
          <h2 className="font-serif text-3xl sm:text-4xl text-white mb-3">
            {appPromoBannerData.title}
          </h2>
          <p className="text-white/70 mb-6 max-w-md">
            {appPromoBannerData.description}
          </p>
          <div className="flex flex-wrap gap-3 justify-center md:justify-start mt-4">
            <Link to="/products" className="px-6 py-3 bg-app-orange text-white font-semibold rounded-xl hover:bg-app-orange-dark inline-flex items-center gap-2">
              Explorar produtos <ArrowRightIcon className="size-4" />
            </Link>
            <Link to="/deals" className="px-6 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20">
              Ver ofertas
            </Link>
          </div>
        </div>

        
      {/* Right side image */}
      <img src={assets.delivery_truck} alt="" className="max-w-60 sm:max-w-96 xl:pr-10"
       />    

        
      </div>

    </section>
  );
}
