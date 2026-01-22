import React, { useEffect } from 'react'

const CleanUpinUseEffect = () => {

    useEffect(() => {
        console.log("Listener added");

        const handleResize = () => {
            console.log("Window resized");
        };

        // ADD event
        window.addEventListener("resize", handleResize);

        // CLEANUP (remove event)
        return () => {
            console.log("Listener removed");
            window.removeEventListener("resize", handleResize);
        };

    }, []);

    return <h2 className="text-center mt-4 p-4">Resize the window & check console</h2>;
}

export default CleanUpinUseEffect
