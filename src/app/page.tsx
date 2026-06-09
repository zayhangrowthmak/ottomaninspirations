import { Hero } from "@/components/Hero";
import { Collection } from "@/components/Collection";
import { Atelier } from "@/components/Atelier";
import { Heritage } from "@/components/Heritage";
import { GrindGuide } from "@/components/GrindGuide";
import { Testimonials } from "@/components/Testimonials";
import { Journal } from "@/components/Journal";
import { Newsletter } from "@/components/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Collection />
      <Atelier />
      <Heritage />
      <GrindGuide />
      <Testimonials />
      <Journal />
      <Newsletter />
    </>
  );
}
