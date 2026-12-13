
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <section className="bg-gray-100 px-5 py-32 text-center">
          <h1 className="text-5xl font-bold text-[#202b45]">
            Smart Study Where Knowledge Meets the Web
          </h1>
        </section>
      </main>
    </>
  );
}

