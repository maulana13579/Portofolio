import React from "react";
import Image from "next/image";

interface ProjectCardProps {
  judul: string;
  deskripsi: string;
  nama_project: string;
  sebagai: string;
  gambar: string;
  href: string;
}

const ProjectCard = ({ judul, deskripsi, nama_project, sebagai, gambar, href  } : ProjectCardProps ) => {
  return(
    <>
          <div className="grid grid-cols-2 mx-10 p-5 border-1 border-transparent border-b-[#111111] text-[#111111]">
            <div className=" h-full gap-5 flex flex-col items-start justify-end p-10 ">
              <div className="flex items-end justify-start font-bold text-2xl">{judul}</div>
              <div className="flex items-end justify-start text-justify ">{deskripsi}</div>
              <a className="outline-1 outline-offset-2 scale-100 hover:scale-110 outline-[#121212] hover:bg-[#121212] hover:text-[#F3F3F3] rounded-3xl  p-2 duration-500" href={href}>Visit the website</a>
            </div>

            <div className="col-span-1 flex flex-col justify-center items-center border-1 border-transparent border-l-[#111111] pt-10">
              <Image
                src={gambar}
                className="w-170 h-100 rounded-2xl "
                alt="project"
                width={1000000000}
                height={1000000000}
                quality={100}
                loading="lazy"
              />
              <div className="flex items-center justify-between w-full px-10 pt-10">
                <div className="text-2xl font-bold">{nama_project}</div>
                <div className="text-xl text-[#636363]">{sebagai}</div>
              </div>
            </div>
          </div>
    </>
  )
}

function Project() {
  return (
    <>
      <div id="project" className="bg-[#F3F3F3] w-full h-full">
        <h1 className="text-[#121212] font-bold  flex justify-center items-center text-6xl py-25">
          Latest Projects
        </h1>
<ProjectCard
  judul="Company Profile Website"
  deskripsi="I developed a modern and responsive company profile website for PT Empat Pilar Abikarya using Next.js and Tailwind CSS. The website showcases the company’s services, legal credentials, and provides an online consultation form. The design emphasizes clarity, credibility, and user-friendly navigation."
  nama_project="PT Empat Pilar Abikarya"
  sebagai="Frontend Developer"
  gambar="/abikarya.png"
  href="https://empatpilar.superdigitalapps.my.id/beranda"
/>

<ProjectCard
  judul="Clone Website"
  deskripsi="I cloned the 'Petani Kode' website as part of my learning journey in web development using React.js and Tailwind CSS. This was my first experience working with APIs, where I learned how to fetch and display dynamic data. The project introduced me to the fundamentals of data fetching, state management, and the basics of frontend-to-backend communication."
  nama_project="Petani Code"
  sebagai="Frontend Developer & UI/UX Designer"
  gambar="/petani.png"
  href="https://uprak-blog.vercel.app/"
  />


        
      </div>
    </>
  );
}

export default Project;

//<Image
//src="/public/Screenshot 2025-08-01 093345.png"
//alt="project"
//fill
//className=" z-0 "
//quality={100}
//fetchPriority="high"
//loading="lazy"
///>
