import { Hero } from "@/components/sections/hero";
import { Facts } from "@/components/sections/facts";
import { Work } from "@/components/sections/work";
import { About } from "@/components/sections/about";
import { PullQuote } from "@/components/sections/pull-quote";
import { Stack } from "@/components/sections/stack";
import { Journey } from "@/components/sections/journey";
import { Certificates } from "@/components/sections/certificates";
import { Labs } from "@/components/sections/labs";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Facts />
      <Work />
      <About />
      <PullQuote />
      <Stack />
      <Journey />
      <Certificates />
      <Labs />
      <Contact />
    </>
  );
}
