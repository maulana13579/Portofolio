"use client"
import React, {} from 'react'

import { HugeiconsIcon } from "@hugeicons/react";
import {Message01Icon, MessageAdd01Icon, MailAdd01Icon
} from "@hugeicons/core-free-icons";


export default

function Qna() {
    return (
        <>
    <div className="bg-[#FFFFFF] dark:bg-[#0F172A]  w-full flex justify-center items-center">
        <div className="bg-[#F9FAFB] dark:bg-[#1E293B] flex flex-col lg:m-5 w-xl p-5 rounded-2xl gap-5">
            <div className="lg:text-lg flex justify-center items-center dark:text-[#F8FAFC]"><HugeiconsIcon icon={Message01Icon} /><span className='ml-1'>Message me</span></div>

            <div className=" flex flex-col">
                <div className="flex justify-start items-center my-1">
                    <HugeiconsIcon icon={MailAdd01Icon} />
                    <div className="dark:text-[#F8FAFC] ml-1">Email</div>
                </div>
                <input type="email" placeholder="Enter your email address" className="duration-500 border-2 rounded-md p-3 dark:border-[#334155] dark:text-[#F8FAFC] hover:border-[#2563EB] focus:border-amber-700 outline-0" required/>
            </div>

            <div className=" flex flex-col">
                <div className="flex justify-start items-center my-1">
                    <HugeiconsIcon icon={MessageAdd01Icon} />
                    <div className="dark:text-[#F8FAFC] ml-1">Message</div>
                </div>
                <textarea rows={4} placeholder="Enter your message" className="duration-500 resize-none scrollbar-hide border rounded-md p-3 dark:border-[#334155] dark:text-[#F8FAFC] hover:border-[#2563EB] focus:border-amber-700 outline-0" required/>
            </div>

            <div className="flex justify-end items-end">
                <button className="duration-500 flex justify-center items-center bg-[#22D3EE] w-fit p-2 rounded-md text-[#F8FAFC] hover:bg-amber-500 hover:text-blue-500 active:text-amber-300 active:bg-amber-950

                ">
                    send
                </button>
            </div>
        </div>
    </div>
    </>
  )
}

