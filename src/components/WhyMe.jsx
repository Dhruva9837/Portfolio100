const values = [
  {
    title: 'Hardworking',
    description:
      "I am dedicated to every project, focusing meticulously on the details and committed to delivering the highest quality work.",
  },
  {
    title: 'Empowering Knowledge',
    description:
      "More than just a designer, I'm a mentor and knowledge sharer, consistently educating my peers for collective growth.",
  },
  {
    title: 'Innovation Leader',
    description:
      'I continuously hone my skills through courses and research, ensuring that my designs and development are innovative.',
  },
]

export default function WhyMe() {
  return (
    <section className="max-w-[1100px] mx-auto py-16 px-8">
      <h2 className="font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-normal mb-10 text-center tracking-wide">
        Why Me?
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
        {values.map((item) => (
          <div
            key={item.title}
            className="group bg-white dark:bg-[#1a1a1a] p-8 rounded-xl border border-[#e5e3de] dark:border-[#2a2a2a] shadow-[0_4px_24px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:border-accent dark:hover:border-dark-accent hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
          >
            <h3 className="text-base font-semibold tracking-[0.15em] uppercase bg-gradient-to-r from-beams-cyan via-beams-purple to-beams-violet bg-clip-text text-transparent mb-4 transition-all duration-300 group-hover:scale-105">
              {item.title}
            </h3>
            <p className="text-[0.95rem] text-[#5a5a5a] dark:text-[#a0a0a0] leading-relaxed m-0">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
