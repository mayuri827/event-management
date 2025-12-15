import React from 'react'

const Artistlist2 = () => {
    return <>


        <div className="bg-white shadow rounded p-3 w-full max-w-md mx-auto">

            <p className="text-sm font-bold">
                Artist Concerts & Tour Dates
                <br />
                <span className="font-extralight text-xs">Events you can’t miss</span>
            </p>
            <hr className="my-2" />

            {/* Single Artist */}
            <div className="flex  gap-3 py-2 border-b last:border-0">
                <img
                    className="rounded-full w-10 h-10 object-cover"
                    src="https://plus.unsplash.com/premium_photo-1738637233381-6f857ce13eb9?q=80&w=1332&auto=format&fit=crop"
                    alt="artist"
                />
                <div className="flex-1">
                    <h2 className="font-semibold text-sm">Sukhbir Singh</h2>
                    <p className="text-xs text-gray-500">Tour Date:Sep 26 - Sep 28</p>
                    <p className="text-xs text-gray-400 truncate">
                        Tour Cities: New York, North Brunswick
                    </p>
                </div>
            </div>

            {/* Dusra Artist */}
            <div className="flex  gap-3 py-2 border-b last:border-0">
                <img
                    className="rounded-full w-10 h-10 object-cover"
                    src="https://plus.unsplash.com/premium_photo-1738637233381-6f857ce13eb9?q=80&w=1332&auto=format&fit=crop"
                    alt="artist"
                />
                <div className="flex-1">
                    <h2 className="font-semibold text-sm">Sukhbir Singh</h2>
                    <p className="text-xs text-gray-500">Tour Date:Sep 26 - Sep 28</p>
                    <p className="text-xs text-gray-400 truncate">
                        Tour Cities: New York, North Brunswick
                    </p>
                </div>
            </div>
        </div>


    </>
}

export default Artistlist2
