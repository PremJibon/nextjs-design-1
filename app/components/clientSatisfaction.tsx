import Image from "next/image";
import g1 from "@/public/img/Ellipse.png";
import g2 from "@/public/img/Ellipse2.png";
import g3 from "@/public/img/Ellipse(1).png";
import g4 from "@/public/img/4.png";
import g5 from "@/public/img/Slide Switcher.png";
export const ClientSatisfaction = () => {
    return (
        <div className="w-full h-auto flex flex-col items-center justify-center">
            <div className="max-w-5xl w-full px-6 mx-auto flex flex-col py-20">
                <p className="text-[#244886] font-dm-sans font-bold text-[14px] leading-[40px] tracking-[2.1px] text-center uppercase">
                    Testimonial
                </p>
                <h1 className="font-dm font-bold text-[36px] leading-[55px] tracking-[-1.5px] text-center align-middle">
                    Meet Client Satisfaction
                </h1>
            </div>
            <div className="max-w-7xl w-full px-6 mx-auto flex py-4 gap-2">

                <div className='w-1/3 flex flex-col gap-2 shadow-lg p-7'>
                    <p>⭐⭐⭐⭐🩶</p>
                    <h3 className='font-dm font-bold text-[16px] leading-[33px] tracking-normal align-middle'>Modern look & trending design</h3>
                    <p className="font-dm font-normal text-[18px] leading-[38px] tracking-normal">
                        Get working experience to work with this amazing team & in future want to work together for bright future projects and also make deposit to freelancer.
                    </p>
                    <div className='flex items-center gap-4'>
                        <Image src={g1} className='w-15 h-12' alt="rectangle" />
                        <div className="flex flex-col">
                            <p className="font-dm font-bold text-[16px]  leading-[40px] tracking-[-0.4px] align-middle">
                                Denny Hilguston
                            </p>
                            <p className="font-dm text-[#25A0FF] mb-2 font-medium text-[15px] leading-[40px] tracking-[-0.38px] align-middle">
                                @denny.hil
                            </p>
                        </div>
                    </div>
                </div>

                <div className='w-1/3 flex flex-col gap-2 shadow-md p-7'>
                    <p>⭐⭐⭐⭐🩶</p>
                    <h3 className='font-dm font-bold text-[16px] leading-[33px] tracking-normal align-middle'>Design Quality & performance</h3>
                    <p className="font-dm font-normal text-[18px] leading-[38px] tracking-normal">
                        Get working experience to work with this amazing team & in future want to work together for bright future projects and also make deposit to freelancer.
                    </p>
                    <div className='flex items-center gap-4'>
                        <Image src={g2} className='w-15 h-12' alt="rectangle" />
                        <div className="flex flex-col">
                            <p className="font-dm font-bold text-[16px]  leading-[40px] tracking-[-0.4px] align-middle">
                                Denny Hilguston
                            </p>
                            <p className="font-dm text-[#25A0FF] mb-2 font-medium text-[15px] leading-[40px] tracking-[-0.38px] align-middle">
                                @denny.hil
                            </p>
                        </div>
                    </div>
                </div>

                <div className='w-1/3 flex flex-col gap-2 shadow p-7'>
                    <p>⭐⭐⭐⭐🩶</p>
                    <h3 className='font-dm font-bold text-[16px] leading-[33px] tracking-normal align-middle'>Modern look & trending design</h3>
                    <p className="font-dm font-normal text-[18px] leading-[38px] tracking-normal">
                        Get working experience to work with this amazing team & in future want to work together for bright future projects and also make deposit to freelancer.
                    </p>
                    <div className='flex items-center gap-4'>
                        <Image src={g3} className='w-15 h-12' alt="rectangle" />
                        <div className="flex flex-col">
                            <p className="font-dm font-bold text-[16px]  leading-[40px] tracking-[-0.4px] align-middle">
                                Denny Hilguston
                            </p>
                            <p className="font-dm text-[#25A0FF] mb-2 font-medium text-[15px] leading-[40px] tracking-[-0.38px] align-middle">
                                @denny.hil
                            </p>
                        </div>
                    </div>
                </div>

                <Image src={g4} className='absolute right-30' alt="rectangle" />

            </div>

            <div>

            </div>
            <div className='flex justify-center items-center mt-8 mb-8'>
                <Image src={g5} className='' alt="rectangle" />

            </div>

        </div>
    );
};