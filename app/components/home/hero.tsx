import { FaFolder, FaSearch } from "react-icons/fa";
import { IoFolderOutline } from "react-icons/io5";
import { TfiMedallAlt } from "react-icons/tfi";
import { BsPersonVcard } from "react-icons/bs";
import { IoIosContact } from "react-icons/io";




export default function Hero() {
  const cards = [
    {
      number: 134,
      title: "Our Online Course",
      icon: <IoFolderOutline size={30} />,
    },
    {
      number: 299,
      title: "Academic Programs",
      icon: <TfiMedallAlt size={30} />,
    },
    {
      number: 684,
      title: "Certified Student",
      icon: <BsPersonVcard size={30} />,
    },
    {
      number: 941,
      title: "Enrolled Students",
      icon: <IoIosContact size={30} />,
    },
  ];
  return (
    <>
      <div className="flex px-[100px] row bg-[url('/bghero.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="pl-6 py-[250px]">
          <h1 className="text-[64px]  font-jost text-[#0b104a] w-[546px] font-bold">
            <span className="text-[#525fe1]">Smart Study</span> <br />
            Where Knowledge Meets the Web
          </h1>
          <h5 className=" w-[436px] text-[16px] text-[#4a5355] font-[DM-sans]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum
            delectus nisi illo nesciunt fuga, accusantium quas
          </h5>

          <div className="flex pt-6">
            <div className="text-black bg-white py-4 px-5 w-110  ">
              <input
                type="text"
                className="focus:outline-none w-full"
                placeholder="Search Your Course Here"
              />
            </div>
            <div>
              <button className="bg-[#525fe1] gap-2 flex text-white w-30 py-4 px-4">
                <span>Search</span>
                <span className="mt-1">
                  <FaSearch />
                </span>
              </button>
            </div>
          </div>
        </div>
        <div className="py-[150px] px-[12px]">
          <img src="/herosecimg.png" className="w-[600px] h-[700px]" />
          {/* <form action="#" className="banner_subs">
  <input
    type="text"
    className="form-control home_si"
    placeholder="Search your course here"
    required
  />

  <button type="submit" className="subscribe__btn">
    Search <i className="fa fa-paper-plane-o"></i>
  </button>
</form> */}
        </div>
       
      </div>
      <div className="container mx-auto -mt-16 flex gap-6">
       {cards.map((item, index) => (
          <div className="w-[600px] h-25 bg-white flex items-center justify-center px-2 py-4 gap-5 border-1 rounded-2xl border-[#ccc]">
            <div>
              <span className="w-12 h-12 flex items-center justify-center bg-red-300 rounded-full block">
                {item.icon}
              </span>
            </div>
            <div>
              <span className="text-[36px] block font-bold">{item.number}</span>
              <span>{item.title}</span>
            </div>
          </div>
        ))}
        </div>
    </>
  );
}
