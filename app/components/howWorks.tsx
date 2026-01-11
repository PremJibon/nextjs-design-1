import Image from "next/image";
import g1 from "@/public/img/01.png";
import g2 from "@/public/img/02.png";
import g3 from "@/public/img/03.png";
import g4 from "@/public/img/04.png";
import arrow from "@/public/img/arrow.png";
import arrow2 from "@/public/img/arrow2.png";
import r1 from "@/public/img/Rectanglerounded.png";
import r2 from "@/public/img/Rectangle 2.1.png";

export const HowWorks = () => {
    return (
        <div className="w-full items-center justify-center bg-[linear-gradient(105.18deg,_#1E3C72_-2.04%,_#2A5298_107.42%)]">
            
            <div className="max-w-5xl w-full px-6 mx-auto flex flex-col py-20">
                <p className="font-dm font-bold text-white text-[14px] leading-[40px] tracking-[2.1px] text-center uppercase">
                    Core Features
                </p>
                <h1 className="font-dm font-bold text-white text-[36px] leading-[55px] tracking-[-1.5px] text-center">
                    Let’s see how it works
                </h1>
            </div>

            <Image src={r1} className='absolute mb-30 '  alt="rectangle" />

            <div className="max-w-7xl w-full px-6 mx-auto flex py-20 text-white">

                <div className='w-1/4 flex flex-col'>
                <div className="flex">
                    <Image src={g1} className='w-15 h-12' alt="rectangle" />
                    <Image src={arrow} className='w-50 h-12  left-[370px] pt-4 absolute' alt="rectangle" />
                </div> 
                    
                    <h2 className="font-dm font-bold text-[22px] leading-[155%] mt-4">
                        Set disbursement
                        Instructions
                    </h2>
                    <p className="font-dm font-normal text-[15px] leading-[26px] mt-3 pr-3">
                        Get your blood tests delivered athome collect a sample from theyour blood tests.
                    </p>


                </div>
                <div className='w-1/4 flex flex-col'>
                    <div className="flex">
                        <Image src={g2} className='w-15 h-12' alt="rectangle" />
                        <Image src={arrow2} className='w-50 h-12  left-[370px] pt-4 ' alt="rectangle" />
                    </div> 
                    <h2 className="font-dm font-bold text-[22px] leading-[155%] mt-4">
                        Assembly retrieves funds from your account
                    </h2>
                    <p className="font-dm font-normal text-[15px] leading-[26px] mt-3 pr-3">
                        Get your blood tests delivered athome collect a sample from theyour blood tests.
                    </p>


                </div>
                <div className='w-1/4 flex flex-col'>
                    <div className="flex">
                        <Image src={g3} className='w-15 h-12' alt="rectangle" />
                        <Image src={arrow} className='w-50 h-12  left-[370px] pt-4 ' alt="rectangle" />
                    </div> 
                    <h2 className="font-dm font-bold text-[22px] leading-[155%] mt-4">
                        Assembly initiates disbursement
                    </h2>
                    <p className="font-dm font-normal text-[15px] leading-[26px] mt-3 pr-3">
                        Get your blood tests delivered athome collect a sample from theyour blood tests.
                    </p>


                </div>
                <div className='w-1/4 flex flex-col'>
                    <div className="flex">
                        <Image src={g4} className='w-15 h-12' alt="rectangle" />
                        
                    </div>
                    
                    <h2 className="font-dm font-bold text-[22px] leading-[155%] mt-4">
                        Customer receives funds payment
                    </h2>
                    <p className="font-dm font-normal text-[15px] leading-[26px] mt-3 pr-3">
                        Get your blood tests delivered athome collect a sample from theyour blood tests.
                    </p>


                </div>

                
            </div>


            
        </div>
    );
}