import Image from "next/image";
import group from "@/public/img/Group1.png";
import w from "@/public/img/w (1).png";
import w1 from "@/public/img/w (1).png";
import w2 from "@/public/img/w (2).png";
import w3 from "@/public/img/w (3).png";
import w4 from "@/public/img/w (4).png";
import w5 from "@/public/img/w (5).png";
import w6 from "@/public/img/w (6).png";


export const Exiting = () => {
    return (

        <div className='w-full  h-[700px] items-center justify-center mt-40'>
            <p className="font-dm text-[#244886] text-[14px] font-bold leading-[40px] tracking-[2.1px] text-center uppercase">
                Quality features
            </p>
            <h1 className="font-dm text-[36px] font-bold leading-[55px] tracking-[-1.5px] text-center">
                Meet exciting feature of app
            </h1>


            <div className="w-full px-6 mx-auto max-w-7xl flex justify-center items-center mt-20">

                <div className='w-1/3 flex gap-2'>
                    <div>
                        <Image src={w6} className='w-18 h-16' alt="rectangle" />
                    </div>
                    <div className="w-[250px]">
                        <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                            Smart Features
                        </h2>
                        <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                            Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                        </p>
                    </div>
                </div>
                <div className='w-1/3 flex gap-2'>
                    <div>
                        <Image src={w5} className='w-18 h-16' alt="rectangle" />
                    </div>
                    <div className="w-[250px]">
                        <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                            Fast Performance
                        </h2>
                        <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                            Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                        </p>
                    </div>
                </div>
                <div className='w-1/3 flex gap-2'>
                    <div>
                        <Image src={w4} className='w-18 h-16' alt="rectangle" />
                    </div>
                    <div className="w-[250px]">
                        <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                            Unlimited Content
                        </h2>
                        <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                            Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                        </p>
                    </div>
                </div>
                
            </div>



            <div className="w-full px-6 mx-auto max-w-7xl flex justify-center items-center mt-15">

                <div className='w-1/3 flex gap-2'>
                    <div>
                        <Image src={w3} className='w-18 h-16' alt="rectangle" />
                    </div>
                    <div className="w-[250px]">
                        <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                            Ultimate Customization
                        </h2>
                        <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                            Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                        </p>
                    </div>
                </div>
                <div className='w-1/3 flex gap-2'>
                    <div>
                        <Image src={w1} className='w-18 h-16' alt="rectangle" />
                    </div>
                    <div className="w-[250px]">
                        <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                            Boost Productivity
                        </h2>
                        <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                            Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                        </p>
                    </div>
                </div>
                <div className='w-1/3 flex gap-2'>
                    <div>
                        <Image src={w2} className='w-18 h-16' alt="rectangle" />
                    </div>
                    <div className="w-[250px]">
                        <h2 className="font-dm text-[18px] font-bold leading-none tracking-normal mb-2">
                            Customer Support
                        </h2>
                        <p className="font-dm text-[15px] font-normal leading-[26px] tracking-normal">
                            Get your blood tests delivered at let home collect sample from the victory of the managments.your blood tests.
                        </p>
                    </div>
                </div>
                
            </div>

        </div>
    );
}