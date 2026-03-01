import { SocialIcons } from "./ui/social-icons"

export default function Contact() {
  return (
    <section id="contact" className="max-w-[1100px] mx-auto py-12 px-8 text-center">
      <p className="text-lg text-[#5a5a5a] dark:text-[#a0a0a0] mb-6">Contact me today –</p>

      <div className="flex justify-center">
        <SocialIcons />
      </div>
    </section>
  )
}
