export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen px-6 py-20 flex items-center justify-center"
    >
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Education
        </h2>

        <div className="space-y-6">
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition">
            <h3 className="text-2xl font-bold text-purple-400">
              MCA – Computer Applications
            </h3>
            <p className="text-gray-300 mt-2">
              Mahatma Gandhi Kashi Vidyapith
            </p>
            <p className="text-gray-400">2023 – 2025</p>
          </div>

          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-purple-500 transition">
            <h3 className="text-2xl font-bold text-purple-400">
              BSc – Mathematics
            </h3>
            <p className="text-gray-300 mt-2">
              Mahatma Gandhi Kashi Vidyapith
            </p>
            <p className="text-gray-400">2019 – 2022</p>
          </div>
        </div>
      </div>
    </section>
  );
}
