import Image from "next/image";
import mobile from "@/public/img/mobilepic.png";
export const SecurePayment = () => {
    return (
        <div className="w-full items-center justify-center ">
            <div className="rounded-tl-[250px] max-w-6xl w-full mx-auto flex overflow-hidden bg-[linear-gradient(287.67deg,rgba(255,253,230,0.35)_-3.53%,rgba(255,253,230,0.07)_-3.52%,rgba(224,239,250,0.35)_92.55%)]">
                <div className='w-1/2'>
                    <Image src={mobile} className="w-full h-auto object-cover" alt="mobile" />
                </div>

                <div className="w-1/2 justify-center  p-5 gap-3 flex flex-col">
                    <p className="font-dm font-bold text-[14px] text-[#244886] leading-[40px] tracking-[2.1px] uppercase align-middle">
                        Core features
                    </p>
                    <h1 className="font-dm font-bold text-[48px] leading-[55px] tracking-[-1.5px]">
                        Secure Payment Transaction System with #1 Ranking
                    </h1>
                    <p className="font-dm font-normal text-[18px] leading-[42px] tracking-[0px]">
                        Get your tests delivered at let home collect sample from the victory of the managments that supplies best design system guidelines ever. Get your tests delivered at let home collect sample.
                    </p>
                    <button className="w-[150px] h-[50px] rounded-[50px] bg-[#1F3E76] text-white opacity-100 mt-5">
                        Learn More
                    </button>




                </div>
            </div>
        </div>
    );
};