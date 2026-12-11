import React from "react";
import Footer from "./Footer";

const features = [
  {
    title: "CURATED INSPIRATION",
    description: "Discover hand-picked design ideas from top creatives worldwide.",
  },
  {
    title: "SEAMLESS MOODBOARDS",
    description: "Create and organize stunning moodboards in just a few clicks.",
  },
  {
    title: "CUSTOMIZABLE TEMPLATES",
    description: "Access a library of templates to kickstart your design projects.",
  },
  {
    title: "INTUITIVE DESIGN TOOLS",
    description: "Streamlined interface to explore, edit, and share your creations.",
  },
];

const Features = () => {
  return (
    <div className="flex flex-col gap-20">
      <p className="text-stone-800 font-normal text-base text-justify lg:hidden">
        DesignSpark is crafted for designers, artists, and creatives who prioritize
        <span className="font-medium">inspiration over complexity.</span> Whether
        you&apos;re brainstorming a new project or curating a portfolio, DesignSpark
        simplifies the process — so you can focus on unleashing your creativity.
      </p>

      <div className="flex flex-col gap-10">
        <div className="grid-cols-2 gap-4 sm:grid hidden">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col gap-1">
              <p className="text-stone-800 font-normal text-xs geist_mono_3338cb72-module__gn49ZW__className tracking-[0.48px]">
                {feature.title}
              </p>
              <p className="text-stone-500 dark:text-stone-600 font-normal text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Features;