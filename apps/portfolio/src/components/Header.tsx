import React, { useState } from 'react';

export const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed top-6 left-0 right-0 z-50 flex flex-col items-center px-4 pointer-events-none">
            <nav className="pointer-events-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-full py-1 pl-3 pr-2 shadow-lg dark:shadow-black/50 flex items-center justify-between gap-4 md:gap-8 max-w-2xl w-full transition-all relative z-50">
                <div className="flex items-center gap-2 pl-1">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 shrink-0">
                        <img
                            alt="Indra Avatar"
                            className="w-full h-full object-cover"
                            src="/profile.jpg"
                        />
                    </div>
                    <span className="font-bold text-sm md:text-base text-gray-900 dark:text-white">Indra Wijaya</span>
                </div>
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
                    <a className="hover:text-black dark:hover:text-white transition-colors" href="#products">Products</a>
                    <a className="hover:text-black dark:hover:text-white transition-colors" href="#social-media">Social Media</a>
                    <a className="hover:text-black dark:hover:text-white transition-colors" href="#about">About</a>
                </div>
                <button
                    className="md:hidden text-gray-600 dark:text-gray-300 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span className="material-icons-round">{isMenuOpen ? 'close' : 'menu'}</span>
                </button>
                <a className="hidden md:flex bg-primary text-white text-sm font-semibold py-2.5 px-5 rounded-full hover:opacity-90 transition-opacity items-center gap-1 shrink-0" href="mailto:indr4kun@gmail.com">
                    Hubungi Saya
                    <span className="material-icons-round text-base leading-none">arrow_forward</span>
                </a>
            </nav>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="pointer-events-auto w-full max-w-2xl mt-2 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-3xl p-4 shadow-xl flex flex-col gap-2 md:hidden animate-in slide-in-from-top-5 duration-200 origin-top">
                    <a className="px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white text-sm font-semibold transition-all" href="#products">
                        Products
                    </a>
                    <a className="px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white text-sm font-semibold transition-all" href="#social-media">
                        Social Media
                    </a>
                    <a className="px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white text-sm font-semibold transition-all" href="#about">
                        About
                    </a>
                    <div className="h-px bg-gray-100 dark:bg-gray-700 my-1"></div>
                    <a className="bg-primary text-white text-sm font-semibold py-3 px-5 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2" href="mailto:indr4kun@gmail.com">
                        Hubungi Saya
                        <span className="material-icons-round text-base leading-none">arrow_forward</span>
                    </a>
                </div>
            )}
        </header>
    );
};
