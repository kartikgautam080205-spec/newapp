import { MdArrowOutward } from "react-icons/md";
import { IoBookOutline } from "react-icons/io5";
import { TfiAlarmClock } from "react-icons/tfi";
import { IoMdStar } from "react-icons/io";


import Image from "next/image"


export default function Courses() {
  const courses = [
   {
      image: "/images/courses/1.png",
      category: "Education",
      icon3: <IoMdStar />,
      title: "Complete User fundamentals beginners to advanced",
      lessons: "12 Course",
      icon: <IoBookOutline />,
      duration: "2 Hrs 32 Min",
      icon2: <TfiAlarmClock />,
      price: "99$",
    },
    {
      image: "/images/courses/2.png",
      category: "UI/UX",
      icon3: <IoMdStar />,
      title: "Advanced Android 12 & Kotlin Development Course",
      lessons: "41 Course",
      icon: <IoBookOutline />,
      duration: "3 Hrs 32 Min",
      icon2: <TfiAlarmClock />,
      price: "49$",
    },
    {
      image: "/images/courses/3.png",
      category: "Lifestyle",
      icon3: <IoMdStar />,
      title: "Complete HTML, CSS and Javascript Course",
      lessons: "32 Course",
      icon: <IoBookOutline />,
      duration: "2 Hrs 32 Min",
      icon2: <TfiAlarmClock />,
      price: "Free",
    },
    {
      image: "/images/courses/4.png",
      category: "Science",
      icon3: <IoMdStar />,
      title: "IOS and Swift Complete iOS Application Development",
      lessons: "19 Course",
      icon: <IoBookOutline />,
      duration: "2 Hrs 32 Min",
      icon2: <TfiAlarmClock />,
      price: "59$",
    },
    {
      image: "/images/courses/5.png",
      category: "Modern",
      icon3: <IoMdStar />,
      title: "Learn graphics design with a best IT Trainer",
      lessons: "22 Course",
      icon: <IoBookOutline />,
      duration: "2 Hrs 32 Min",
      icon2: <TfiAlarmClock />,
      price: "79$",
    },
    {
      image: "/images/courses/6.png",
      category: "Marketing",
      icon3: <IoMdStar />,
      title: "Complete data science for your next business",
      lessons: "11 Course",
      icon: <IoBookOutline />,
      duration: "2 Hrs 32 Min",
      icon2: <TfiAlarmClock />,
      price: "39$",
    },
  ];
  return (
    <>
      <div className="my-8 font-jost pt-20 px-[100px]">

        <div className="flex justify-between items-end">
          <h2 className="text-[40px] w-[700px] h-[100px] leading-12 px-4 font-semibold">
            Join with more than <span className="text-[#525fe1]">80,000+ </span>
            Courses & Learning creators.
          </h2>
          <div className="">
            <button className="bg-[#525fe1] text-white flex hover:bg-red-300 duration-300 ease-in cursor-pointer font-semibold px-[30px] py-[15px]">
              View All Courses <MdArrowOutward />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-12 gap-8">

        
{courses.map((course, index) => (
  <div
    key={index}
    className="border border-[#eeeeee]"
  >
    <div className="relative w-full h-[230px]">
      <Image
        src={course.image}
        alt={course.title}
        fill
        className="object-cover"
      />
      <span className="text-[16px] font-dm font-normal text-white absolute bg-[#525fe1] px-[10px] py-[2px] rounded-sm rotate-270 font-medium hover:bg-red-400 duration-200 ease-in top-16 -left-2">
        {course.category}
      </span>
    </div>
    <div className="flex item-center text-red-400 text-2xl justify-center mt-6">
      {course.icon3}
      {course.icon3}
      {course.icon3}
      {course.icon3}
      {course.icon3}
    </div>

    <div className="p-6">

      <h3 className="text-[22px] hover:text-[#525fe1] cursor-pointer flex text-center font-semibold text-[#0b104a] mt-3 mb-5">
        {course.title}
      </h3>

      <div className="flex gap-2  text-[16px] px-10 text-gray-500 border-b pb-4">
        <span className="pt-1 text-[#525fe1] font-semibold">{course.icon}</span>
        <span>{course.lessons}</span>
        <span className="pt-1 text-[#525fe1]">{course.icon2}</span>
        <span>{course.duration}</span>
      </div>

      <div className="flex justify-center items-center cursor-pointer hover:text-red-400 pt-4 font-semibold text-[18px] text-[#525fe1] duration-200 ease-in">
          Course Fee - {course.price}
      </div>
    </div>
  </div>
))}


      </div>
    </div>
    
      
    
    </>
  );
}
