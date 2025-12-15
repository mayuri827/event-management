import React from 'react'
import Navbar from './Navbar'
import band from '../../assets/band.jpg'
import UpcomeingEvents from './UpcomeingEvents'
import About from './About'
import Footer from './Footer'
const Home = () => {
    return <>

        <div className="text-center text-white px-6 py-12">

            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                LET'S JOIN CONCERT OF THE
            </h1>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                BIGGEST BAND{" "}
                <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text">
                    IN THE WORLD
                </span>
            </h1>


            <p className="text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
                The latest concert ticket ordering platform that is easy to reach, fast, and at
                low prices. Find your favorite band, order tickets now
            </p>
        </div>


        <div>
            <div>
                <div className="grid grid-cols-4 gap-4 max-w-6xl mx-auto">
                    <div
                        className="h-[400px] bg-no-repeat bg-center"
                        style={{
                            backgroundImage: `url(${band})`,
                            backgroundSize: "400% auto",
                            backgroundPosition: "10% 40%",
                        }}
                    ></div>

                    <div
                        className="h-[400px] bg-no-repeat bg-center"
                        style={{
                            backgroundImage: `url(${band})`,
                            backgroundSize: "400% auto",
                            backgroundPosition: "50%",
                        }}
                    ></div>

                    <div
                        className="h-[400px] bg-no-repeat bg-center"
                        style={{
                            backgroundImage: `url(${band})`,
                            backgroundSize: "400% auto",
                            backgroundPosition: "59%",
                        }}
                    ></div>

                    <div
                        className="h-[400px] bg-no-repeat bg-center"
                        style={{
                            backgroundImage: `url(${band})`,
                            backgroundSize: "400% auto",
                            backgroundPosition: "95% 40%",
                        }}
                    ></div>
                </div>

            </div>

        </div>
        <br />
        <UpcomeingEvents />
        <About />

    </>
}

export default Home