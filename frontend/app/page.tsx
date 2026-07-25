import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import Process from "@/components/landing/Process";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Process />
    </>
  );
}