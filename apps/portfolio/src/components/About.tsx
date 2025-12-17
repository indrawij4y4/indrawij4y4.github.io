import React from 'react';

export const About: React.FC = () => {
    return (
        <section className="container mx-auto px-6 py-20 relative z-10" id="about">
            <div className="max-w-3xl mx-auto text-center mb-20 relative z-10 flex flex-col items-center">
                <div className="relative w-40 h-40 md:w-48 md:h-48 mb-8 group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity duration-300 animate-pulse"></div>
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl relative z-10">
                        <img
                            alt="Indra Profile"
                            className="w-full h-full object-cover"
                            src="/profile.jpg"
                        />
                    </div>
                </div>
                <h1 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-gray-900 dark:text-white mb-2">About</h1>
                <h2 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white mb-6">Indra Wijaya</h2>

                <p className="font-sans text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto text-balance">
                    Saya seorang mahasiswa aktif informatika di universitas Hamzanwadi yang memiliki minat terhadap teknologi seperti kecerdasan buatan, pemograman dan jaringan.
                </p>
            </div>
        </section>
    );
};
