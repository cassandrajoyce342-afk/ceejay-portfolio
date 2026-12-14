import { skillsData } from "@/data/skills";
import SkillBadge from "@/components/SkillBadge";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="min-h-[13rem] rounded-2xl border-[5px] border-[#F5D659] bg-[#EDEEAD]/70 dark:bg-transparent p-6 flex flex-col justify-between shadow-sm">
          <div>
            <h2 className="text-2xl font-bold mb-3">Who I Am</h2>
            <p className="text-sm leading-relaxed">
              Hi! I'm <strong>Cassandra Joyce Arellano</strong>—most people call me{" "}
              <strong>CJ</strong>. I'm a 2nd-year{" "}
              <strong>BS Information Technology</strong> student at{" "}
              <strong>Holy Cross of Davao College</strong>, passionate about
              turning ideas into clean, human-centered digital experiences.
            </p>
          </div>
        </div>

        <div className="min-h-[13rem] rounded-2xl border-[5px] border-[#F5D659] bg-[#EDEEAD]/70 dark:bg-transparent p-6 flex flex-col justify-between shadow-sm">
          <div>
            <h2 className="text-2xl font-bold mb-3">What I Love Doing</h2>
            <p className="text-sm leading-relaxed">
              My sweet spot is where design meets code. I love wireframing and
              prototyping intuitive <strong>UI/UX interfaces in Figma</strong> and
              bringing them to life through responsive{" "}
              <strong>front-end web design</strong>—paying close attention to
              typography, color, and the little details that make a site feel
              effortless.
            </p>
          </div>
        </div>

        <div className="min-h-[13rem] rounded-2xl border-[5px] border-[#F5D659] bg-[#EDEEAD]/70 dark:bg-transparent p-6 flex flex-col justify-between shadow-sm">
          <div>
            <h2 className="text-2xl font-bold mb-3">Beyond the Screen</h2>
            <p className="text-sm leading-relaxed">
              When I step away from Figma and VS Code, you'll usually find me
              strumming my <strong>guitar</strong>, <strong>singing</strong> along
              to my favorite tracks, queueing up for{" "}
              <strong>online games</strong>, or unwinding with a good{" "}
              <strong>podcast</strong> for fresh inspiration.
            </p>
          </div>
        </div>

        <div className="min-h-[13rem] rounded-2xl border-[5px] border-[#F5D659] bg-[#EDEEAD]/70 dark:bg-transparent p-6 flex flex-col justify-between shadow-sm">
          <div>
            <h2 className="text-2xl font-bold mb-3">Career Goals</h2>
            <p className="text-sm leading-relaxed">
              My goal is to grow into a versatile{" "}
              <strong>UI/UX Designer & Front-End Developer</strong>—building
              accessible, visually engaging web applications that solve real-world
              problems and deliver meaningful user experiences.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-3xl font-bold">Technical Skills</h2>
          <a
            href="/resume.pdf"
            download="Cassandra_Joyce_Arellano_Resume.pdf"
            className="inline-block px-6 py-2.5 rounded-xl bg-[#F5D659] hover:brightness-95 text-[#483A23] text-sm font-semibold shadow-sm transition self-start"
          >
            Download Resume
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {skillsData.map((skill) => (
            <SkillBadge key={skill.id} name={skill.name} level={skill.level} />
          ))}
        </div>
      </div>
    </div>
  );
}