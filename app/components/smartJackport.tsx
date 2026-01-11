import Image from "next/image";
import rectangle2 from "@/public/img/groupphoto.png";

export const SmartJackport = () => {
    return (
        <div className="w-full h-[700px] items-center justify-center mt-20">
            <div className="max-w-5xl w-full px-6 mx-auto flex">
                <div className="w-1/2">
                    <p className="font-dm font-bold text-[#244886] mb-3 text-[14px] leading-[40px] tracking-[2.1px] uppercase align-middle">
                        Core features
                    </p>
                    <h1 className="font-dm font-bold mb-3 text-[48px] leading-[55px] tracking-[-1.5px]">
                        Smart Jackpots that you may love this anytime & anywhere
                    </h1>

                    <p className="font-dm mb-3 font-normal text-[18px] leading-[42px] tracking-[0px]">
                        Get your tests delivered at let home collect sample from the victory of the managments that supplies best design system guidelines ever. Get your tests delivered at let home collect sample.
                    </p>
                    <button className="w-[150px] h-[50px] bg-[#1F3E76] text-white rounded-[50px] border border-white flex items-center justify-center">
                        Get Started
                    </button>
                </div>

                <div className="w-1/2">
                    <Image src={rectangle2} className='absolute mb-150 mr-80 mb-60 w-[600px] h-[400px]' alt="rectangle" />
                </div>

            </div>
            
        </div>
    )
}