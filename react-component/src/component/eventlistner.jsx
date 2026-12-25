import { useEffect } from "react";

function EventListener() {

  useEffect(() => {

    const handleResize = () => {
      console.log("Window resized!");
    };

    window.addEventListener("resize", handleResize);

    console.log("Event listener added");

    // No cleanup function

  }, []);

  return (
    <div style={{textAlign:"center"}}>
      <h2>Event Listener Example</h2>
      <p>Resize your browser window and check the console.</p>
    </div>
  );
}

export default EventListener;