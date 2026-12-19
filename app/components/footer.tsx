import { Search, Sun } from "lucide-react";
import Link from "next/link"; 
import { FaInfoCircle } from "react-icons/fa";  
import { FaFacebook, FaInfo, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
    return(
        <div className="bg-[#f5f5fd] flex px-[120px] py-[70px]">
            <div>
                <div className="gap-4">
                    <img src="/logo.png" />
                </div>
                <div className="w-60 mt-6 text-[#4a5355] text-[16px] leading-[30px] font-dm sans">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis placeat repudiandae cum modi
                </div>
                <div className="flex gap-12">
                    <div className="bg-white"><FaXTwitter/></div>
                    <FaFacebook/>
                    <FaInstagram/>
                    <FaInfoCircle/>
                </div>
            </div>
            <div className="ml-8">
                <div className="text-[black] font-bold font-sans text-[20px]">About Eduleb</div>
                <div className="mt-4">
                    <ul className="font-sans text-[#0b104a] mt-7">
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">About Us</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Instructor Registration</Link>
                            </li>
                        <li className="mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Become A Teacher</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">All Instructors</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Asked Question</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Contact Us</Link>
                            </li>

                    </ul>
                </div>
            </div>
            <div className="ml-8">
                <div className="text-black font-bold font-jost text-[20px]">Popular Courses</div>
                <div className="mt-4">
                    <ul className="font-sans text-[#0b104a] mt-7">
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Development</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Art & Design</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Visual Design</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Graphic design</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Code Inspection</Link>
                            </li>
                        <li className=" mb-4">
                            <Link href="/" className="hover:text-[#525fe1]">Digital Marketing</Link>
                            </li>

                    </ul>
                </div>
            </div>
            <div className="ml-8">
                <div className="text-black font-bold font-Jost text-[20px]">Contact Info</div>
                <div className="mt-4">
                    <ul className="font-sans text-[#4a5355] mt-7">
                        <li className="w-50 text-base/7 mb-6">2570 Quadra Street Victoria Road, New York, Canada</li>
                        <li className=" mb-6">+88 457 845 695 4</li>
                        <li className=" mb-6">
                            <Link href="/" className="text-[#525fe1] hover:text-red-400">Contact Whatsapp</Link>
                            </li>
                        <li className=" mb-6">example@yourmail.com</li>
                       </ul>
                </div>
            </div>  
            <div className="ml-8">
            <div className="text-grey font-bold font-Jost text-[20px]">Download App</div>
            <div className="w-40 mt-6 text-[#4a5355] text-[16px] leading-[30px] font-sans">
                   Download our app from app play store and goole play store.
                </div>
                
           </div>
        </div>
    )
}