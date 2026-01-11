"use client";
import Image from "next/image";
import rec from "@/public/img/howworksrec (1).png";
import rec2 from "@/public/img/howworksrec (2).png";
import { use } from "react";
export const WorkHow = () => {
    return (
        <div className="w-full items-center justify-center bg-[linear-gradient(105.18deg,_#1E3C72_-2.04%,_#2A5298_107.42%)]">
            <div className="max-w-5xl w-full px-6 mx-auto flex flex-col py-20">
                <p className="font-dm font-bold text-white text-[14px] leading-[40px] tracking-[2.1px] text-center uppercase">
                    Whats the function
                </p>
                <h1 className="font-dm font-bold text-white text-[36px] leading-[55px] tracking-[-1.5px] text-center">
                    Let’s see how it works
                </h1>
            </div>

            <div className="max-w-6xl w-full px-6 mx-auto flex py-20 gap-4">

                <div className="w-1/2 items-center px-4 bg-[#2F5392] rounded p-10 pl-6">

                    <p className="font-['DM Sans'] font-bold text-[22px] mb-2 text-white leading-[100%] tracking-[-0.55px] align-bottom">
                        Free Plan
                    </p>
                    <p className="font-['DM Sans'] font-normal text-white text-[16px] leading-[28px] tracking-[0px] align-middle">
                        For Small teams or office
                    </p>
                    <div className='p-4 mt-5'>
                        <ul className="space-y-2">

                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-green-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-white text-[16px] leading-[26px] tracking-[0px]">
                                    Ultimate access to all course, exercises and assessments
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-green-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-white text-[16px] leading-[26px] tracking-[0px]">
                                    Free acess for all kind of exercise corrections with downloads.
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-green-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-white text-[16px] leading-[26px] tracking-[0px]">
                                    Total assessment corrections with free download access system
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-gray-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-white text-[16px] leading-[26px] tracking-[0px]">
                                    Unlimited download of courses on the mobile app contents
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-gray-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-white text-[16px] leading-[26px] tracking-[0px]">
                                    Download and print courses and exercises in PDF
                                </p>
                            </li>

                        </ul>
                    </div>
                    <div className='mx-auto justify-center items-center flex mt-10'>
                        <button className="w-[170px] h-[50px] rounded-full bg-white  font-['DM Sans'] font-semibold text-[14px] uppercase tracking-[2px] flex items-center justify-center hover:bg-blue-700 transition">
                            Get Started
                        </button>
                    </div>




                </div>

                <div className="w-1/2 items-center px-4 bg-white rounded p-10 pl-6">

                    <p className="font-['DM Sans'] font-bold text-[22px] mb-2 leading-[100%] tracking-[-0.55px] align-bottom">
                        Free Plan
                    </p>
                    <p className="font-['DM Sans'] font-normal text-[16px] leading-[28px] tracking-[0px] align-middle">
                        For Small teams or office
                    </p>
                    <div className='p-4 mt-5'>
                        <ul className="space-y-2">

                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-green-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-[16px] leading-[26px] tracking-[0px]">
                                    Ultimate access to all course, exercises and assessments
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-green-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-[16px] leading-[26px] tracking-[0px]">
                                    Free acess for all kind of exercise corrections with downloads.
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-green-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal  text-[16px] leading-[26px] tracking-[0px]">
                                    Total assessment corrections with free download access system
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-gray-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal  text-[16px] leading-[26px] tracking-[0px]">
                                    Unlimited download of courses on the mobile app contents
                                </p>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="mt-2 h-2 w-2 rounded-full bg-gray-500 shrink-0"></span>
                                <p className="font-['DM Sans'] font-normal text-[16px] leading-[26px] tracking-[0px]">
                                    Download and print courses and exercises in PDF
                                </p>
                            </li>

                        </ul>
                    </div>
                    <div className='mx-auto justify-center items-center flex mt-10'>
                        <button className="w-[170px] h-[50px] rounded-full bg-[#1F3E76] text-white font-['DM Sans'] font-semibold text-[14px] uppercase tracking-[2px] flex items-center justify-center hover:bg-blue-700 transition">
                            Get Started
                        </button>
                    </div>




                </div>
                
            </div>
            <Image src={rec} className=" " alt="rectangle" />

        </div>
    );
}