import { ArrowRightIcon, MapPinIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { heroSectionData } from "../../assets/assets";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[560px] sm:min-h-[600px] mb-12 rounded-3xl flex items-center shadow-xl shadow-black/10">

      {/* Background image */}
      <img
        src={heroSectionData.hero_image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />
      <div className="absolute inset-x-0 top-0 flex h-1" aria-hidden="true">
        <span className="w-1/3 bg-neutral-950" />
        <span className="w-1/3 bg-app-orange" />
        <span className="w-1/3 bg-app-gold" />
      </div>

      {/* Conteúdo */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full">
        <div className="max-w-2xl">

          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-white/10 border border-white/20 rounded-full mb-6 backdrop-blur-md">
            <MapPinIcon className="w-4 h-4 text-app-gold" />
            Feito para o dia a dia em Angola
          </span>

          {/* Title */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight mb-5">
            Sabores de Angola,
            <br className="hidden sm:block" />{" "}
            <span className="text-app-gold relative">
              à sua mesa.
              <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-app-orange rounded-full" />
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-8 max-w-xl">
            {heroSectionData.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">

            {/* Primary */}
            <Link
              to="/products"
              className="px-8 py-3.5 bg-app-orange text-white font-semibold rounded-full
                         hover:bg-app-orange-dark transition-all active:scale-[0.98]
                         shadow-lg shadow-app-orange/25 flex items-center gap-2"
            >
              Explorar produtos
              <ArrowRightIcon className="w-4 h-4" />
            </Link>

            {/* Secondary */}
            <a
              href="#categorias"
              className="px-8 py-3.5 text-white font-medium rounded-full
                         border border-white/25 hover:bg-white/10
                         transition-all backdrop-blur-md flex items-center gap-2"
            >
              Ver categorias
              <ArrowRightIcon className="w-4 h-4 opacity-80" />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}