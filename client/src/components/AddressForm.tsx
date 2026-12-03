import { XIcon } from "lucide-react";
import type { Dispatch, SetStateAction, SubmitEventHandler } from "react";
import type { Address } from "../types";

interface AddressFormProps {
    resetForm: () => void;
    handleSubmit: SubmitEventHandler<HTMLFormElement>;
    form: Address;
    setForm: Dispatch<SetStateAction<Address>>;
    editingId: string | null;
}

export function AddressForm({ resetForm, handleSubmit, form, setForm, editingId }: AddressFormProps) {

    return (
        <>
            {/* Overlay */}
            <div className="fixed inset-0 bg-black/55 backdrop-blur-sm z-50" />

            {/* Form container */}
            <div onClick={resetForm} className="fixed inset-0 z-50 flex-center p-4">
                <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit} className="bg-white border border-app-border rounded-2xl p-6 w-full max-w-lg shadow-2xl animate-fade-in">
                    {/* form header */}
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-semibold text-app-green">
                            {editingId ? "Editar Endereço" : "Adicionar Novo Endereço"}
                        </h2>
                        <button type="button" onClick={resetForm} className="p-2 hover:bg-app-cream rounded-lg">
                            <XIcon className="size-5" />
                        </button>
                    </div>

                    {/* form input fields */}
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="address-label" className="block text-sm font-semibold text-app-green mb-1.5">Rótulo</label>
                            <input id="address-label" type="text" placeholder="Casa, Trabalho, etc." className="w-full px-4 py-2.5 text-sm rounded-xl border border-app-border focus:border-app-orange focus:ring-4 focus:ring-app-orange/10 outline-none" required value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
                        </div>
                        <div>
                            <label htmlFor="address-street" className="block text-sm font-semibold text-app-green mb-1.5">Endereço</label>
                            <input id="address-street" type="text" className="w-full px-4 py-2.5 text-sm rounded-xl border border-app-border focus:border-app-orange focus:ring-4 focus:ring-app-orange/10 outline-none" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label htmlFor="address-city" className="block text-sm font-semibold text-app-green mb-1.5">Cidade</label>
                                <input id="address-city" type="text" className="w-full px-4 py-2.5 text-sm rounded-xl border border-app-border focus:border-app-orange focus:ring-4 focus:ring-app-orange/10 outline-none" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                            </div>
                            <div>
                                <label htmlFor="address-state" className="block text-sm font-semibold text-app-green mb-1.5">Estado</label>
                                <input id="address-state" type="text" className="w-full px-4 py-2.5 text-sm rounded-xl border border-app-border focus:border-app-orange focus:ring-4 focus:ring-app-orange/10 outline-none" required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label htmlFor="address-zip" className="block text-sm font-semibold text-app-green mb-1.5">Código postal</label>
                                <input id="address-zip" type="text" className="w-full px-4 py-2.5 text-sm rounded-xl border border-app-border focus:border-app-orange focus:ring-4 focus:ring-app-orange/10 outline-none" required value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} />
                            </div>
                            <div className="flex items-end pb-1">
                                <label htmlFor="default" className="flex items-center gap-2 cursor-pointer">
                                    <input id="default" type="checkbox" className="accent-app-orange" checked={form.isDefault} onChange={(e) => setForm({...form, isDefault: e.target.checked})} />
                                    <span  className="text-sm text-app-text"> Definir como padrão </span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* submit button */}
                    <button type="submit" className="mt-6 w-full py-3 bg-app-orange text-white font-semibold rounded-xl hover:bg-app-orange-dark transition-colors">
                        {editingId ? "Atualizar Endereço" : "Salvar Endereço"}
                    </button>
                </form>
            </div>
        </>
    )
}
