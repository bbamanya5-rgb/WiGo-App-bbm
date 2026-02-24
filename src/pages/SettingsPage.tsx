import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';

const SettingsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-w-dark text-white pb-12">
            {/* Header */}
            <div className="flex items-center gap-4 p-6 pb-6">
                <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-xl font-bold">Paramètres</h1>
            </div>

            <div className="px-6 space-y-8">

                {/* Group 1: Préférences App */}
                <div>
                    <h2 className="text-xs font-bold text-w-text-gray uppercase tracking-wider mb-3 px-1">Préférences App</h2>
                    <div className="bg-w-gray rounded-2xl border border-white/5 overflow-hidden">
                        <div className="p-4 flex items-center justify-between border-b border-white/5">
                            <span className="font-semibold text-[15px]">Langue</span>
                            <div className="flex items-center gap-2">
                                <span className="text-w-text-gray text-sm">Français (RDC)</span>
                                <ChevronRight size={18} className="text-w-text-gray" />
                            </div>
                        </div>

                        <div className="p-4 flex items-center justify-between border-b border-white/5">
                            <span className="font-semibold text-[15px]">Mode Sombre</span>
                            <div className="w-12 h-6 bg-w-red rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 bottom-1 w-4 bg-white rounded-full shadow-sm"></div>
                            </div>
                        </div>

                        <div className="p-4 flex items-center justify-between">
                            <span className="font-semibold text-[15px]">Notifications push</span>
                            <div className="w-12 h-6 bg-w-red rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 bottom-1 w-4 bg-white rounded-full shadow-sm"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Group 2: Fonctionnalités RDC & IA */}
                <div>
                    <h2 className="text-xs font-bold text-w-text-gray uppercase tracking-wider mb-3 px-1">Fonctionnalités RDC & IA</h2>
                    <div className="bg-w-gray rounded-2xl border border-white/5 overflow-hidden">

                        <div className="p-4 flex items-center justify-between border-b border-white/5">
                            <div>
                                <span className="font-semibold text-[15px] block">Options de routage IA</span>
                                <span className="text-xs text-w-text-gray mt-0.5 block">Éviter les bouchons (Kinshasa)</span>
                            </div>
                            <ChevronRight size={18} className="text-w-text-gray" />
                        </div>

                        <div className="p-4 flex items-center justify-between border-b border-white/5">
                            <div className="pr-4">
                                <span className="font-semibold text-[15px] block">Mode Connexion Lente</span>
                                <span className="text-xs text-w-text-gray mt-0.5 block leading-tight">Désactiver les cartes 3D pour économiser les données</span>
                            </div>
                            <div className="w-12 h-6 bg-w-red rounded-full relative cursor-pointer shrink-0">
                                <div className="absolute right-1 top-1 bottom-1 w-4 bg-white rounded-full shadow-sm"></div>
                            </div>
                        </div>

                        <div className="p-4 flex items-center justify-between">
                            <span className="font-semibold text-[15px]">Devise principale</span>
                            <div className="flex items-center gap-2">
                                <span className="text-w-text-gray text-sm">CDF (Francs)</span>
                                <ChevronRight size={18} className="text-w-text-gray" />
                            </div>
                        </div>

                    </div>
                </div>

                {/* Group 3: Légal & À propos */}
                <div>
                    <h2 className="text-xs font-bold text-w-text-gray uppercase tracking-wider mb-3 px-1">Légal & À propos</h2>
                    <div className="bg-w-gray rounded-2xl border border-white/5 overflow-hidden">
                        <div className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer">
                            <span className="font-semibold text-[15px]">Conditions Générales RDC</span>
                            <ChevronRight size={18} className="text-w-text-gray" />
                        </div>
                        <div className="p-4 flex items-center justify-between border-b border-white/5 cursor-pointer">
                            <span className="font-semibold text-[15px]">Politique de confidentialité</span>
                            <ChevronRight size={18} className="text-w-text-gray" />
                        </div>
                        <div className="p-4 flex items-center justify-between">
                            <span className="font-semibold text-[15px]">Version</span>
                            <span className="text-w-text-gray text-sm">v1.0.4 (Build 42)</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SettingsPage;
