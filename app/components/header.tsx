import Link from "next/link";

const Navbar = () =>{
  return(<>
   <nav className="navbar bg-white border-b px-4 py-4 justify-between flex itmes-center">
    <div>
    <img
     src="/logo.png" width="150" className="mt-2" />
     </div>
      <div className="navpills flex ">
    <ul className="navpills flex gap-8 itmes-center">
      <li> 
        <Link href="/" className="py-4 block text-black font-semibold">HOME</Link>
      </li>
      <li> 
        <Link href="/about" className="py-4 block text-black  font-semibold">ABOUT</Link>
      </li>
      <li> 
        <Link href="/contact" className="py-4 block text-black font-semibold">COURSE</Link>
      </li>
      <li> 
        <Link href="/contact" className="py-4 block text-black font-semibold">PAGES</Link>
      </li>
      <li> 
        <Link href="/blog" className="py-4 block text-black uppercase font-semibold">Blog</Link>
      </li>
    </ul>
    </div>
    <div className="flex gap-4">
      <button className="text-black">Sign up</button>
      <button className="text-white bg-[#525fe1] py-3 px-4 ">Sign up</button>
    </div>
   </nav>
  </>)
}

export default Navbar;
