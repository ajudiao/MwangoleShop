import { MapPinIcon, TruckIcon, XIcon } from "lucide-react";
import { useState } from "react";

export function Banner() {
  const [bannerVisible, setBannerVisible] = useState(() => {
    return sessionStorage.getItem("banner_dismissed") !== "true";
  });

  const dismissBanner = () => {
    setBannerVisible(false);
    sessionStorage.setItem("banner_dismissed", "true");
  };

  return (
    <div>
      {bannerVisible && (
        <div className="relative overflow-hidden bg-linear-to-r from-neutral-950 via-red-900 to-neutral-950 text-white text-xs sm:text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex-center gap-6">
            <div className="flex-center gap-2">
              <TruckIcon className="size-4 shrink-0" />
              <span className="font-medium">
                Produtos do dia, ofertas especiais e entregas em Luanda.</span>
            </div>
            <span className="hidden sm:inline text-white/40"> | </span>
            <div className="hidden sm:flex items-center gap-2">
              <MapPinIcon className="size-3.5 text-app-gold shrink-0" />
              <span>Descubra os sabores de Angola na MwangoléShop.</span>
            </div>
          </div>

          <button
            onClick={dismissBanner}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors"
          >
            <XIcon
              className="size-4"
            />
          </button>
        </div>
      )}
    </div>
  );
}
