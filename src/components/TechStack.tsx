"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

const technologies = [
  { name: "React", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" },
  { name: "Node.js", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg" },
  { name: "MongoDB", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg" },
  { name: "Express", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg" },
  { name: "TypeScript", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" },
  { name: "Tailwind", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original-wordmark.svg" },
  { name: "Framer Motion", icon: "https://www.framer.com/images/favicons/favicon.png" },
  { name: "Next.js", icon: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" },
];

function TechIconCard({ name, icon }: { name: string; icon: string }) {
  // Using the "Story" style: circular with segmented borders
  const segmentCount = 4;
  const gapDegrees = 12;
  const segmentDegrees = (360 - gapDegrees * segmentCount) / segmentCount;
  const segmentColors = ["stroke-beams-cyan", "stroke-beams-purple", "stroke-beams-violet", "stroke-beams-cyan"];


  return (
    <div className="flex flex-col items-center gap-2 group shrink-0 mx-4">
      <div className="relative w-[72px] h-[72px]">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          {Array.from({ length: segmentCount }).map((_, index) => {
            const startAngle = -90 + index * (segmentDegrees + gapDegrees);
            const endAngle = startAngle + segmentDegrees;
            const startRad = (startAngle * Math.PI) / 180;
            const endRad = (endAngle * Math.PI) / 180;
            const radius = 46;
            const x1 = 50 + radius * Math.cos(startRad);
            const y1 = 50 + radius * Math.sin(startRad);
            const x2 = 50 + radius * Math.cos(endRad);
            const y2 = 50 + radius * Math.sin(endRad);
            return (
              <path
                key={index}
                d={`M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`}
                fill="none"
                strokeWidth="4"
                strokeLinecap="round"
                className={cn(segmentColors[index], "opacity-80 group-hover:opacity-100 transition-opacity")}
              />
            );
          })}
        </svg>

        <div className="absolute inset-[6px] rounded-full bg-background p-[2px]">
          <div className="w-full h-full rounded-full overflow-hidden bg-white/5 flex items-center justify-center p-3">
            <img
              src={icon}
              alt={name}
              className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110"
            />
          </div>
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-[#5a5a5a] dark:text-[#a0a0a0] group-hover:text-accent dark:group-hover:text-dark-accent transition-colors">
        {name}
      </span>
    </div>
  );
}

export default function TechStack() {
  // Duplicate the list to create a seamless loop
  const duplicatedTech = [...technologies, ...technologies, ...technologies];

  return (
    <section id="tech-stack" className="py-20 overflow-hidden border-t border-[#e5e3de] dark:border-[#2a2a2a]">
      <div className="max-w-[1100px] mx-auto px-8 mb-12">
        <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-normal text-center tracking-wide">
          Tech Stack
        </h2>
      </div>

      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: [0, -100 * technologies.length] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {duplicatedTech.map((tech, idx) => (
            <TechIconCard key={`${tech.name}-${idx}`} name={tech.name} icon={tech.icon} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
