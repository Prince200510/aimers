import React from "react";
import DarkModeToggle from "./DarkModeToggle"

function App() {
  return (

    <>
      <div className="h-screen flex  flex-col justify-center items-center bg-primary dark:bg-primary-dark">
       <DarkModeToggle/>
        <h1 className="text-center text-4xl text-white">DarkMode in TailwindCSS v4</h1>
       
      </div>
    </>
  );
}

export default App;
