import { Link } from "react-router-dom";
import { categoriesData } from "../../assets/assets";

export function HomeCategories() {
  return (
    <section id="categorias" className="py-16 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-app-orange mb-2">
            Escolha com facilidade
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Explore por categoria
          </h2>

          <p className="text-app-text-light mt-1">
            Do essencial aos sabores que fazem parte da nossa mesa.
          </p>
        </div>

        <div className="flex items-center gap-4 mt-8 overflow-x-scroll no-scrollbar">
          {categoriesData.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              onClick={() => window.scrollTo(0, 0)}
              className="group flex min-w-28 flex-col items-center gap-3 rounded-2xl p-4 white"
            >
              <div className="size-18 sm:size-26 sm:p-2 rounded-2xl overflow-hidden ring-1 ring-transparent transition-all group-hover:scale-105 group-hover:ring-app-gold/60">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              <span className="text-sm font-medium text-center group-hover:text-app-orange">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
