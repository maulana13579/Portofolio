import React from "react";

const description = "I'm Arfa. I Have experience working with modern web technologies such as HTML, CSS, JavaScript, and frameworks like React and Next.js. I am also familiar with tools like Figma for UI/UX design. My goal is to contribute to real-world projects, collaborate with professionals, and continuously improve my technical and creative abilities.";


function Hero() {
  return (
    <>
      <div id="hero" className="bg-[#F3F3F3] w-full h-full flex flex-col justify-center items-start py-30">
        <div className="text-center text-8xl font-bold text-[#121212] mx-30 mb-20">
          Frontend Developer
        </div>
        <div className="text-[#121212] text-justify ml-30 mr-250 ">
          <p>{description}</p>
        </div>
      </div>
      <div className="bg-[#F3F3F3] w-full h-auto">
      <div className="border-1 border-transparent border-b-[#111111] mx-10"/>
      </div>
    </>
  );
}

export default Hero;


    // <div className=" w-full h-screen bg-[#F3F3F3] text-[#111111]">

    //   <div className=" z-20 flex flex-col justify-center items-center h-full text-center px-6">
    //     <h1 className="text-4xl md:text-6xl font-bold">Arfa Banu Maulana</h1>
    //     <p className="mt-4 text-lg md:text-xl">Frontend Developer & Creative Mind</p>
    //     <button className="duration-500 mt-6 px-6 py-3 bg-[#1F29] rounded-xl hover:bg-[#991B1B] transition cursor-pointer hover:text-[#60A5FA] hover:outline-amber-400 hover:outline-3 hover:outline-offset-3 active:outline-amber-400 active:outline-6 active:outline-offset-6 active:text-amber-300 active:bg-amber-950">
    //       Contact Me
    //     </button>
    //   </div>
    // </div>