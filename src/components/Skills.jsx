import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-10">Skills</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {Object.entries(skills).map(([title, list]) => (
          <div key={title} className="bg-gray-800 p-6 rounded-xl">
            <h3 className="text-blue-400 text-xl mb-4">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {list.map((item) => (
                <span key={item} className="px-3 py-1 bg-gray-700 rounded-full text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
