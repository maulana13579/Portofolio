import React from "react";
import Image from "next/image";


interface NavbarMenu {
  href: string
  label: string
}

const NavbarMenu =({
  href, label
}: NavbarMenu) => {
  return (
    
            <a href={href} className="text-[#121212] bg-[#F3f3f3] hover:text-[#F3F3F3] hover:bg-[#121212] p-2 rounded-3xl h-fit w-fit outline-1 outline-offset-2 outline-[#121212] duration-500">{label}</a>
  )
}

export default function Navbar() {
  return (
    <>
      <div className="bg-[#F3F3F3] sticky w-full  top-0 z-50">
        <div className=" top-0 bg-[#F3F3F3] z-50 w-full text-[#111111] p-4 flex justify-between items-center px-30  ">
          <div className="flex gap-4 ">
            <Image
            src="/icon.png"
            
                className="w-10 h-10"
                alt="icon"
                width={1000000000}
                height={1000000000}
                quality={100}
                loading="lazy"
            />
          </div>
          <div className="flex gap-4">
            <NavbarMenu href="#hero" label="About Me"/>
            <NavbarMenu href="#project" label="Projects"/>
            <NavbarMenu href="#footer" label="Contact Me"/>
          </div>
        </div>
    <div className="border-1 border-transparent border-b-[#111111] mx-10"/>
      </div>
    </>
  );
}

  // interface NavbarTabCardState {
  //   href: string
  //   label: string
  // }
  
  // const NavbarTabCard =({
  //  label , href
  // }: NavbarTabCardState) => {
  //   return (
  //     <Link href={href} className="text-[#121212] outline-[#121212] hover:border-none outline-2 outline-offset-2 hover:bg-[#121212] hover:text-[#F3F3F3] rounded-3xl hover:outline-2 hover:outline-offset-2 hover:outline-[#121212] p-2 duration-500">{label}</Link>
  //   )
  // }


            {/* <NavbarTabCard href="/home" label="Homes"/>
            <NavbarTabCard href="/projects" label="projects"/> */}