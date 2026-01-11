import Image from "next/image";
import rectangle2 from "@/public/img/Group 8.png";
import group1 from "@/public/img/Group.png";
import group from "@/public/img/Group1.png";
export const Jackpot = () => {
    return (
        <div className="w-full items-center justify-center mt-5">
            <div className="max-w-5xl w-full px-6 mx-auto flex ">
                <div className="w-1/2 ml-4">
                    <Image src={rectangle2} className='absolute mb-150 mr-80 mb-60 w-[400px]' alt="rectangle" />

                </div>
                <div className="w-1/2 justify-center items-center gap-4 mt-30">
                    <p className="font-dm text-[14px] font-bold leading-[40px] tracking-[2.1px] uppercase">
                        Core features
                    </p>
                    <h1 className="font-dm text-[48px] font-bold leading-[55px] tracking-[-1.5px]">
                        Smart Jackpotsthat you may love this anytime & anywhere
                    </h1>
                        <div>
                            <div className="flex gap-4 mt-12 p-3">
                                <div>
                                    <Image src={group1} className='w-20 h-12' alt="rectangle" />
                                </div>
                                <div className="">
                                    <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                                        Smart Features
                                    </h2>
                                    <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                                        Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                                    </p>
                                </div>
                                
                            </div>
                            <div className="flex gap-4 mt-12 shadow p-3 rounded">
                                <div>
                                    <Image src={group} className='w-20 h-12' alt="rectangle" />
                                </div>
                                <div className="">
                                    <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                                        Secure Contents
                                    </h2>
                                    <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                                        Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                                    </p>
                                </div>
                                
                            </div>
                        </div>


                </div>
            </div>

        </div>
    );
}