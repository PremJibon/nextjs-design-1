import Image from "next/image";
import icon1 from "@/public/img/icon1.png";
import icon2 from "@/public/img/icon(2).png";
import icon3 from "@/public/img/icon(3).png";

export const Featureex = () => {
    return (
        <div className='w-full
  h-[700px]
  
  items-center
  justify-center    
  
  text-white
  mt-20
  
  '>
            <p className="font-dm text-[14px] text-[#244886] font-bold leading-[40px] tracking-[2.1px] text-center uppercase">
                Quality features
            </p>

            <h1 className="font-dm text-gray-900 text-[36px] font-bold leading-[55px] tracking-[-1.5px] text-center">
                Meet exciting feature of app
            </h1>
            <div className="mt-10 flex justify-center gap-4 w-full px-6 mx-auto max-w-7xl">
                <div className="w-1/3 h-[300px] flex flex-col items-center justify-center gap-4 rounded-xl bg-white shadow">
                    <Image src={icon1} alt="Icon" className="w-[60px] h-[60px]" />

                    <h2 className="font-dm text-[18px] text-gray-900 font-bold leading-[30px] text-center">
                        Vector Editing
                    </h2>
                    <p className="font-dm text-[15px] font-normal text-gray-700 leading-[28px] tracking-normal text-center">
                        Get your blood tests delivered at home collect a sample from the your blood tests.
                    </p>

                </div>

                <div className="w-1/3 h-[300px] flex flex-col items-center justify-center gap-4 rounded-xl  shadow">
                    <Image src={icon2} alt="Icon" className="w-[60px] h-[60px]" />

                    <h2 className="font-dm text-[18px] text-gray-900 font-bold leading-[30px] text-center">
                        Quality & short-period
                    </h2>
                    <p className="font-dm text-[15px] font-normal text-gray-700 leading-[28px] tracking-normal text-center">
                        Get your blood tests delivered at home collect a sample from the your blood tests.
                    </p>

                </div>

                <div className="w-1/3 h-[300px] flex flex-col items-center justify-center gap-4 rounded-xl bg-white shadow">
                    <Image src={icon3} alt="Icon" className="w-[60px] h-[60px]" />

                    <h2 className="font-dm text-[18px] text-gray-900 font-bold leading-[30px] text-center">
                        Vector Editing
                    </h2>
                    <p className="font-dm text-[15px] font-normal text-gray-700 leading-[28px] tracking-normal text-center">
                        Get your blood tests delivered at home collect a sample from the your blood tests.
                    </p>

                </div>

            </div>

        </div>
    );
}