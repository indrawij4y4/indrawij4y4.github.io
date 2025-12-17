import React from 'react';

export const Products: React.FC = () => {
    return (
        <section className="container mx-auto px-6 py-20 relative z-10" id="products">
            <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
                <h1 className="font-display font-extrabold text-4xl md:text-5xl lg:text-6xl tracking-tight text-gray-900 dark:text-white mb-6">
                    Beberapa Projek
                </h1>
                <p className="font-mono text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    From initial concept to final deployment.<br />
                    I write clean, maintainable code that builds the foundation of your digital presence.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto relative z-10">
                {/* Money Tracker */}
                <article className="group flex flex-col bg-card-light dark:bg-card-dark rounded-3xl p-3 border border-gray-200 dark:border-gray-800 shadow-xl dark:shadow-black/20 hover:shadow-2xl hover:shadow-primary/5 dark:hover:shadow-white/5 transition-all duration-300 hover:-translate-y-1">
                    <div className="h-56 rounded-2xl bg-gray-100 dark:bg-gray-800 overflow-hidden relative mb-4">
                        <img alt="Money Tracker Interface" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" src="/money-tracker.png" />
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold font-mono border border-gray-200 dark:border-gray-700">
                            Web App
                        </div>
                    </div>
                    <div className="px-3 pb-4 flex-1 flex flex-col">
                        <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">Money Tracker</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                            Sebuah web app untuk memonitoring keungan anda memiliki fitur export CSV
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                            <span className="text-xs font-mono text-gray-500">React / Postgresql</span>
                            <a className="text-sm font-bold text-accent hover:text-blue-400 flex items-center gap-1 transition-colors" href="#">
                                Explore
                                <span className="material-icons-round text-base">arrow_forward</span>
                            </a>
                        </div>
                    </div>
                </article>

                {/* VisionFlow API */}
                <article className="group flex flex-col bg-card-light dark:bg-card-dark rounded-3xl p-3 border border-gray-200 dark:border-gray-800 shadow-xl dark:shadow-black/20 hover:shadow-2xl hover:shadow-primary/5 dark:hover:shadow-white/5 transition-all duration-300 hover:-translate-y-1">
                    <div className="h-56 rounded-2xl bg-gray-100 dark:bg-gray-800 overflow-hidden relative mb-4">
                        <img alt="Vision API Interface" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfEdHWlw-dlZsKLhV7sO_ksTfArzM5Oz-1zrwmhR-3QaLBGgm2FOrPdXOTM3D4H2D76SSxfAqYhHqRIVaYXrEV646_vY89hNWlsgYzyJ0pr0VUxcZJrixfIHgEcO9Ela99HECczkRLXhAW0PW7Me8mbYqLqJRKlplFqNVIXYmahj9q-CJe8MB89wyLK_lfWr-NZXAFTPZlJ0Gw6j0UprcsipGlG_9z8HjNHzOV8e4QglRAvr-zRg_yYcwKlRzjYsgigvrB8FfInk2_" />
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold font-mono border border-gray-200 dark:border-gray-700">
                            API
                        </div>
                    </div>
                    <div className="px-3 pb-4 flex-1 flex flex-col">
                        <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">VisionFlow API</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                            High-performance computer vision API for real-time object detection and manufacturing defect analysis.
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                            <span className="text-xs font-mono text-gray-500">TensorFlow / FastAPI</span>
                            <span className="text-sm font-bold text-gray-400 flex items-center gap-1 cursor-not-allowed">
                                Not Available
                                <span className="material-icons-round text-base">block</span>
                            </span>
                        </div>
                    </div>
                </article>

                {/* NeuralWriter */}
                <article className="group flex flex-col bg-card-light dark:bg-card-dark rounded-3xl p-3 border border-gray-200 dark:border-gray-800 shadow-xl dark:shadow-black/20 hover:shadow-2xl hover:shadow-primary/5 dark:hover:shadow-white/5 transition-all duration-300 hover:-translate-y-1">
                    <div className="h-56 rounded-2xl bg-gray-100 dark:bg-gray-800 overflow-hidden relative mb-4">
                        <img alt="Content Generator" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2dIpf4T2pZP2kYFTxofjIiakeHV2eWogGfnsIsjMGSF4kq0kSnTkpN4yLl-1GDcrhXpwaZ6QGKnibRRApeNDSFQnviLpgXiGPsViS5BL7idKOlvlmNkTUSs3rY4sWZxOHLAqmogoTi0z8L9A-PkZm0IAwjrE3AAGgxjY17bd_iO4Tc4Vjxoquzdkj640CuQgae88vzmso2TCaDhXq7wIJrDPZXJhgNGCJHIU3Ia9VMzllxaOnVIFfM1CdDOCCMY94-oy5fPWI2Aqh" />
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold font-mono border border-gray-200 dark:border-gray-700">
                            Web App
                        </div>
                    </div>
                    <div className="px-3 pb-4 flex-1 flex flex-col">
                        <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-2">NeuralWriter</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                            SEO-optimized content generation tool that mimics personal writing styles using fine-tuned GPT models.
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                            <span className="text-xs font-mono text-gray-500">Next.js / OpenAI</span>
                            <span className="text-sm font-bold text-gray-400 flex items-center gap-1 cursor-not-allowed">
                                Not Available
                                <span className="material-icons-round text-base">block</span>
                            </span>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
};
