export default function About() {
  return (
    <section id="about" className="max-w-[1100px] mx-auto py-16 px-8">
      <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-normal mb-10 text-center tracking-wide">
        About Me
      </h2>
      <div className="max-w-[640px] mx-auto text-center">
        <p className="text-lg text-[#5a5a5a] dark:text-[#a0a0a0] leading-relaxed mb-6">
          With a solid background in UI/UX and development, my experience has been focused on developing
          user-centric designs. My approach involves simplifying complex ideas into intuitive and effective
          user experiences, aligning with both user requirements and business goals.
        </p>
        <a
          href="#about"
          data-cursor="button"
          className="inline-block py-3 px-6 border-2 border-beams-cyan text-beams-cyan no-underline font-medium text-sm tracking-wide rounded-md transition-all duration-300 ease-out hover:bg-beams-cyan hover:text-[#030014] hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(24,204,252,0.4)]"
        >
          More About Me
        </a>
      </div>
    </section>
  )
}
