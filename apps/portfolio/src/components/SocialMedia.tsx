import React from 'react';

export const SocialMedia: React.FC = () => {
    return (
        <section className="container mx-auto px-6 py-20 relative z-10" id="social-media">
            <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
                <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gray-900 dark:text-white mb-6">
                    Connect &amp; <br />
                    <span>
                        Follow My Journey
                    </span>
                </h1>

            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto relative z-10">
                {/* Instagram */}
                <a className="group relative flex items-center p-6 bg-card-light dark:bg-card-dark rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl dark:shadow-black/20 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden" href="https://www.instagram.com/__.indraaaa/" target="_blank" rel="noopener noreferrer">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center text-white shadow-lg shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                    </div>
                    <div className="ml-6 flex-1">
                        <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white">Instagram</h3>
                        <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mb-2">@__.indraaaa</p>
                        <span className="text-xs font-mono text-purple-600 dark:text-purple-400 flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform">
                            Follow
                            <span className="material-icons-round text-sm">arrow_forward</span>
                        </span>
                    </div>
                </a>

                {/* TikTok */}
                <div className="group relative flex items-center p-6 bg-card-light dark:bg-card-dark rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl dark:shadow-black/20 transition-all duration-300 overflow-hidden cursor-not-allowed opacity-80">
                    <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="w-20 h-20 rounded-2xl bg-black flex items-center justify-center text-white shadow-lg shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.03 5.84-.02 8.75-.08 3.12-1.8 5.77-4.67 6.87-3.03 1.14-6.61-.05-8.66-2.61-2.09-2.61-2.02-6.52.26-9.01 2.12-2.32 5.68-2.66 8.35-.95v4.22c-1.8-1.07-4.2-.42-5.26 1.43-.98 1.69-.22 3.94 1.58 4.62 1.8.69 3.86-.06 4.41-1.92.21-.7.2-1.44.2-2.17V.02h-.01z"></path></svg>
                    </div>
                    <div className="ml-6 flex-1 relative z-10">
                        <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white">TikTok</h3>
                        <span className="text-sm font-bold text-gray-400 flex items-center gap-1 mt-1">
                            Not Available
                            <span className="material-icons-round text-base">block</span>
                        </span>
                    </div>
                </div>

                {/* YouTube */}
                <div className="group relative flex items-center p-6 bg-card-light dark:bg-card-dark rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl dark:shadow-black/20 transition-all duration-300 overflow-hidden cursor-not-allowed opacity-80">
                    <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="w-20 h-20 rounded-2xl bg-[#FF0000] flex items-center justify-center text-white shadow-lg shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>
                    </div>
                    <div className="ml-6 flex-1">
                        <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white">YouTube</h3>
                        <span className="text-sm font-bold text-gray-400 flex items-center gap-1 mt-1">
                            Not Available
                            <span className="material-icons-round text-base">block</span>
                        </span>
                    </div>
                </div>

                {/* Facebook */}
                <div className="group relative flex items-center p-6 bg-card-light dark:bg-card-dark rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl dark:shadow-black/20 transition-all duration-300 overflow-hidden cursor-not-allowed opacity-80">
                    <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="w-20 h-20 rounded-2xl bg-[#1877F2] flex items-center justify-center text-white shadow-lg shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
                    </div>
                    <div className="ml-6 flex-1">
                        <h3 className="font-display font-bold text-xl md:text-2xl text-gray-900 dark:text-white">Facebook</h3>
                        <span className="text-sm font-bold text-gray-400 flex items-center gap-1 mt-1">
                            Not Available
                            <span className="material-icons-round text-base">block</span>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};
