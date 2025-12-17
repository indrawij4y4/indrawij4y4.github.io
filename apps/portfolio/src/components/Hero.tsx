import React from 'react';
import { ProfileCard } from './ProfileCard';

export const Hero: React.FC = () => {
    return (
        <main className="container mx-auto px-6 min-h-screen flex items-center justify-center pt-32 md:pt-24 pb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full max-w-6xl">
                <div className="flex flex-col items-start gap-8 z-10">
                    <h1 className="font-display font-extrabold text-7xl sm:text-8xl lg:text-9xl tracking-tight leading-[0.9] text-gray-900 dark:text-white">
                        Hi! I'm <br />
                        <span className="relative">
                            Indra.
                        </span>
                    </h1>
                    <p className="font-mono text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed uppercase tracking-widest">
                        I am an Informatics Student at Hamzanwadi University
                    </p>
                    <div className="mt-4">
                        <a className="group bg-primary text-white font-medium py-3 px-6 rounded-full inline-flex items-center gap-3 transition-all hover:scale-105 shadow-xl shadow-primary/20 dark:shadow-none" href="#products">
                            View My Project
                            <span className="material-icons-round group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </a>
                    </div>
                </div>
                <div className="flex justify-center lg:justify-end">
                    <ProfileCard />
                </div>
            </div>
        </main>
    );
};
