import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="container mx-auto px-6 py-12 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm font-mono text-gray-500 dark:text-gray-400">
                <div>
                    2025 © Edition
                </div>
                <div className="flex items-center gap-2 text-center">
                    dibuat dengan effort, coffe dan pastinya AI <span className="text-lg">☕</span>
                </div>
                <div>
                    <a
                        href="https://github.com/indrawij4y4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-black dark:hover:text-white transition-colors"
                    >
                        Github
                    </a>
                </div>
            </div>
        </footer>
    );
};
