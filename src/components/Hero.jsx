export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center max-w-3xl px-4">
        <h1 className="text-5xl md:text-7xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Hi, I'm Ritik Agrahari
        </h1>
        <p className="mt-4 text-xl text-gray-300">
          Frontend Developer | Problem Solver | Tech Enthusiast
        </p>
        <p className="mt-6 text-gray-400">
          I build responsive, modern and user-friendly web applications.
        </p>
        <button
          onClick={() =>
            document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
          }
          className="mt-8 px-8 py-3 bg-blue-500 rounded-full hover:bg-blue-600"
        >
          Explore My Work
        </button>
      </div>
    </section>
  );
}
