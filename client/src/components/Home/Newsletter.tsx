import { MailIcon } from "lucide-react";


export function Newsletter() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8 rounded-3xl mx-auto shadow-sm border border-app-border mb-20">
      <div className="max-w-2xl mx-auto text-center">
        <div className="size-16 bg-red-50 rounded-2xl flex-center mx-auto mb-6">
          <MailIcon className="size-8 text-app-orange" strokeWidth={1.5} />
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold text-app-green mb-4">Novidades fresquinhas, no seu email</h2>
        <p className="text-app-text-light mb-8 text-base">Receba novidades, inspiração para a sua mesa e ofertas especiais da MwangoléShop.</p>

        <form onSubmit={(e) => e.preventDefault() } className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Digite o seu email" className="flex-1 px-5 py-3.5 rounded-xl border border-app-border focus:border-app-green focus:ring bg-white text-sm transition-all" required />

            <button type="submit" className="px-8 py-3.5 bg-app-green text-white font-semibold rounded-xl hover:bg-app-green-light transition-colors shadow-sm whitespace-nowrap active:scale-[0.98]">Subscrever</button>
        </form>
      </div>
    </section>
  );
}
