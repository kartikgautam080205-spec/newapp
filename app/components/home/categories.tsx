import Image from "next/image"

export default function Categories () {
const categories = [
  {
    icon: '/images/categories/e1.png',
    title:'Digital Marketing'
  },
  {
    icon: '/images/categories/e2.png',
    title:'UI/UX Designing'
  } ,
  {
    icon: '/images/categories/e3.png',
    title:'3D Visual Design'
  },
  {
    icon: '/images/categories/e4.png',
    title:'Content Marketing'
  } ,
  {
    icon: '/images/categories/e5.png',
    title:'Photography'
  } ,
  {
    icon: '/images/categories/e6.png',
    title:'Photo Lifestyle'
  } ,
  {
    icon: '/images/categories/e7.png',
    title:'Art & Design'
  } ,
  {
    icon: '/images/categories/e8.png',
    title:'Finance & Banking'
  } ,
  {
    icon: '/images/categories/e9.png',
    title:'Graphic Design'
  } ,
  {
    icon: '/images/categories/e1.png',
    title:'Interior Design'
  } ,
  {
    icon: '/images/categories/e5.png',
    title:'Photography'
  } ,
  {
    icon: '/images/categories/e8.png',
    title:'Finance & Banking'
  } 
]
return (
    <>
    <div className="py-16 ">
    <div className="text-center px-72">
        <h2 className="text-4xl ">Find out by popular Categories</h2>
        <p className="text-lg mt-4">We offer a brand new approach to the most basic learning paradigms. Choose from a wide range of learning options and gain new skills! Our school is know.</p>
    </div>
   
    </div>

    <div className="flex flex-wrap justify-center gap-4 px-40">
        {categories.map((item,index)=>(
 <div className="bg-white border-1 cursor-pointer hover:bg-[#525fe1] transition-coloured duration-300 ease-in flex gap-3 block items-center justify-center p-2 h-16 w-fit border-[#ccc] rounded-4xl text-[#6d7193] hover:text-white">
        <div className=" bg-white rounded-full">
            <Image
            src={item.icon} alt="digital marketing" height={0} width={16} className="w-12 rounded-full border-[#ECEDFF] border-4" />
        </div>
        <div className="text-[16px] pr-1">{item.title}</div>
    </div>
        ))}
    </div>
    </>
)
}