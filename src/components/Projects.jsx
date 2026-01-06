import { projects } from "../data/projects";
import { ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((p) => (
          <div key={p.title} className="bg-gray-800 p-6 rounded-xl">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="text-gray-400 mt-2">{p.desc}</p>
            <a
              href={p.link}
              target="_blank"
              className="inline-flex gap-2 mt-4 text-blue-400"
            >
              View <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
