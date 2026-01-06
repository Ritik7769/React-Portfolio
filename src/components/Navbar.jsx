import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const sections = ["home", "about", "skills", "education", "projects", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActive(sec);
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className="fixed w-full bg-gray-900/95 backdrop-blur z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        <h1 className="text-2xl font-bold text-blue-400">Ritik Agrahari</h1>

        <div className="hidden md:flex gap-8">
          {sections.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`capitalize hover:text-blue-400 ${
                active === item ? "text-blue-400" : ""
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-gray-800">
          {sections.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="block w-full px-4 py-3 text-left capitalize hover:bg-gray-700"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
