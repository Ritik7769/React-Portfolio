export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center">
          About Me
        </h2>

        <div className="bg-gray-800/60 p-8 rounded-2xl border border-gray-700">
          <p className="text-lg text-gray-300 leading-relaxed">
            I am a passionate software enthusiast with a strong foundation in
            programming, databases, and computer networks. I have completed my
            MCA and BSc in Mathematics from Mahatma Gandhi Kashi Vidyapith.
            <br /><br />
            I am looking for an entry-level opportunity where I can apply my
            technical skills, learn from real-world projects, and grow with the
            organization. I enjoy problem-solving, debugging, and building
            clean, user-friendly web applications.
          </p>
        </div>
      </div>
    </section>
  );
}
