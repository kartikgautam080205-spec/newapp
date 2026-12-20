import Image from "next/image";
import Hero from "./components/home/hero";
import Journey from "./components/home/journey";
import Categories from "./components/home/categories";
import Courses from "./components/home/courses";
import Api1 from "./components/home/api1";
import Education from "./components/home/education";



export default function Home() {
  return (
    <>
      <Hero />
      <Journey />
      <Categories/>
      <Courses/>
      <Api1/>
      <Education />
      <div>This is home page welcome</div>
    </>
  );
}
