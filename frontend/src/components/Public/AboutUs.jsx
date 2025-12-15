




import React, { useRef } from "react";

const AboutUs = () => {
    // 🔑 Ref create karo
    const aboutRef = useRef(null);

    const handleScroll = () => {
        if (aboutRef.current) {
            aboutRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="w-full font-sans text-gray-800">
            {/* Hero Section */}
            <section
                className="relative h-[90vh] flex items-center justify-center text-center bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2')",
                }}
            >
                <div className="absolute inset-0 bg-black/60" />
                {/* Purple Shapes */}
                <div className="absolute left-0 top-1/4 w-52 h-52 bg-purple-500/60 rounded-full blur-2xl"></div>
                <div className="absolute right-0 bottom-1/4 w-52 h-52 bg-purple-600/60 rounded-full blur-2xl"></div>

                {/* Content */}
                <div className="relative z-10 max-w-3xl px-6">
                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                        LET MUSIC FLOW IN YOUR HEART <br /> AND ENRICH YOUR SOUL
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-6">
                        An Annual Music And Arts Festival
                    </p>

                    {/* Down Arrow */}
                    <div className="mt-12 ml-80 animate-bounce">
                        <button
                            onClick={handleScroll}
                            className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-white text-white hover:bg-white hover:text-black transition"
                        >
                            ↓
                        </button>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section
                ref={aboutRef} // 🔑 yaha ref attach kiya
                className="py-20 px-6 md:px-20 text-center bg-white relative"
            >
                <h2 className="text-3xl md:text-4xl font-extrabold text-purple-700 mb-3">
                    ABOUT THE MUSIC FESTIVAL
                </h2>
                <p className="uppercase tracking-[0.3em] text-sm text-gray-600 mb-6">
                    Experience Rock N Roll Like Never Before
                </p>

                <p className="max-w-3xl mx-auto text-gray-600 mb-10">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Risus nec
                    feugiat in fermentum. Egestas diam in arcu cursus euismod quis. Ut
                    sem nulla pharetra, diam sit amet. Sed risus pretium quam vulputate.
                    Aliquet vestibulum sed arcu non. Amet facilisis magna etiam tempor
                    orci eu. Proin sed libero enim sed.
                </p>

                <button className="px-8 py-3 rounded-full bg-purple-700 text-white font-semibold shadow-md hover:bg-purple-800 transition">
                    REGISTER NOW
                </button>

                {/* Decorative Shapes Right Bottom */}
                <div className="absolute right-0 bottom-0 w-60 h-60 opacity-10">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 200 200"
                        className="w-full h-full"
                    >
                        <polygon
                            points="50,0 100,100 0,100"
                            fill="purple"
                            opacity="0.4"
                        />
                        <polygon
                            points="150,50 200,150 100,150"
                            fill="purple"
                            opacity="0.6"
                        />
                    </svg>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;