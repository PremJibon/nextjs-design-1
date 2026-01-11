import Image from "next/image";
import logo from "@/public/img/mockup.png";
import pattern from "@/public/img/pattern.png";
import rectangle from "@/public/img/Rectangle.png";
import rectangle2 from "@/public/img/Rectangle 2.png";
import sponser from "@/public/img/sponser.png";

export const Hero = () => {
    return (
        <div className="
  w-full
  h-[700px]
  flex
  items-center
  justify-center    
  bg-[linear-gradient(105.18deg,_#1E3C72_-2.04%,_#2A5298_107.42%)]
  text-white
  rounded-br-[200px]
    

">
            <div className="max-w-7xl w-full px-6 mx-auto">
                <div className="flex items-center justify-between justify-items-center">

                    {/* Left: Text Content */}
                    <div className="w-1/2">
                        <Image src={rectangle2} className='absolute mb-150 mr-80 mb-60 w-[400px]' alt="rectangle" />

                        <h1 className="font-dm text-[70px] font-[DM-Sans] font-bold leading-tight">
                            Experience your ultimate mobile application
                        </h1>
                        <p className="font-dm text-[18px] font-medium leading-[42px] tracking-normal">
                            Get your blood tests delivered at let home collect sample from the victory of the managments that supplies best
                            design system guidelines ever.                        </p>
                        <div className='flex mt-6 gap-4'>
                            <button
                                className="
    w-[150px]          /* width: 150px */
    h-[50px]           /* height: 50px */
    rounded-[50px]     /* border-radius: 50px */
    bg-[#FFFFFF]
    top-[21px]         /* top: 21px */
    left-[1437px]      /* left: 1437px */
    opacity-100        /* fully opaque */
    border border-white /* white border */
    bg-white-500        /* background color */
    text-black         /* text color */
    hover:opacity-80   /* hover effect */
    flex items-center justify-center  /* center text */
  "
                            >
                                Get Started
                            </button>

                        </div>

                        <Image src={sponser} className=' mt-5' alt="rectangle" />


                    </div>

                    {/* Right: Mobile Image */}
                    <div className="w-1/2 flex justify-center">
                        <Image src={logo} className='w-[900px] h-[600px] ml-40 z-10' alt="Logo" />
                        <Image src={pattern} className='w-[250px] h-[200px] ml-45  absolute' alt="Pattern" />
                        <Image src={rectangle} className='w-[400px] h-[600px] mr-10 mt-9 absolute' alt="rectangle" />

                    </div>

                </div>
            </div>

        </div>

    );
}