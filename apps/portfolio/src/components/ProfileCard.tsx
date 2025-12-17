import React, { useState, useEffect } from 'react';

export const ProfileCard: React.FC = () => {
    const [loopNum, setLoopNum] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [text, setText] = useState('');
    const [delta, setDelta] = useState(150);
    const roles = ["Software Developer", "Designer"];
    const images = ["/slide1.jpg", "/slide2.jpg"];

    useEffect(() => {
        const ticker = setTimeout(() => {
            tick();
        }, delta);

        return () => clearTimeout(ticker);
    }, [text, delta]);

    const tick = () => {
        let i = loopNum % roles.length;
        let fullText = roles[i];
        let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

        setText(updatedText);

        if (isDeleting) {
            setDelta(80); // Deleting speed
        } else {
            setDelta(150); // Typing speed
        }

        if (!isDeleting && updatedText === fullText) {
            setDelta(2000); // Pause at end of word
            setIsDeleting(true);
        } else if (isDeleting && updatedText === '') {
            setIsDeleting(false);
            setLoopNum(loopNum + 1);
            setDelta(150);
        }
    };

    const currentImage = loopNum % images.length;

    return (
        <div className="w-full max-w-lg bg-card-light dark:bg-card-dark rounded-[2.5rem] p-12 shadow-2xl dark:shadow-black/50 border border-gray-100 dark:border-gray-800 relative z-10 transform transition-transform hover:-translate-y-1 duration-300 flex flex-col items-center justify-center text-center">
            <div className="relative shrink-0 mb-6">
                <div className="w-48 h-48 rounded-full bg-black dark:bg-white p-[4px]">
                    <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 p-[4px] overflow-hidden">
                        <img
                            alt="Indra Profile"
                            className="w-full h-full object-cover transition-opacity duration-300"
                            src={images[currentImage]}
                            key={currentImage}
                        />
                    </div>
                </div>
            </div>

            <h2 className="font-display font-bold text-2xl md:text-3xl text-gray-900 dark:text-white transition-opacity duration-500 min-h-[40px] flex items-center justify-center">
                {text}
                <span className="w-1 h-8 bg-gray-900 dark:bg-white ml-1 animate-pulse"></span>
            </h2>
        </div>
    );
};
