import React from "react";
import { FaInstagram, FaLinkedinIn, FaGithub, FaRegFile } from "react-icons/fa";

interface SocialMediaCardState {
  href: string
  icon: React.ReactNode
  aria: string
}

const SocialMediaCard =({
 icon , href, aria
}: SocialMediaCardState) => {
  return (
            <div className="text-[#121212] bg-[#F3f3f3] hover:border-transparent border border-[#121212] hover:text-[#F3F3F3] hover:bg-[#121212] p-2 rounded-full h-fit w-fit duration-500 ">
              <a
                href={href}
                aria-label={aria}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl"
              >
                {icon}
              </a>
            </div>
  )
}

function Footer() {
  return (
    <>
      <div id="footer" className="w-full h-auto bg-[#F3F3F3] text-[#121212]">
        <div className="flex flex-col justify-center items-center gap-15 p-10">
          <div className="flex gap-10">
            <SocialMediaCard href="https://www.instagram.com/banu_selebew" icon={<FaInstagram/> } aria="Instagram"/>
            <SocialMediaCard href="https://www.linkedin.com/in/banu-maulana" icon={<FaLinkedinIn/> } aria="LinkedIn"/>
            <SocialMediaCard href="https://github.com/maulana13579" icon={<FaGithub/> } aria="Github"/>
            <SocialMediaCard href="https://www.canva.com/design/DAGl_UCQp1Q/Fk2uFITLOpfpOzDtpO1YUA/edit?utm_content=DAGl_UCQp1Q&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" icon={<FaRegFile/> } aria="CV"/>
          </div>
          <div className="text-6xl font-bold">
            Looking for a Frontend developer?
          </div>
          <button className="hover:bg-[#121212] rounded-3xl outline-1 outline-offset-2 outline-[#121212] hover:text-[#F3F3F3] p-2 duration-500 ">
            Send me a message
          </button>
        </div>
      </div>
    </>
  );
}

export default Footer;