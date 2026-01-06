import { Github, Linkedin, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-10">Contact</h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        <a href="mailto:aagrahariritik@gmail.com" className="contact-box">
          <Mail /> aagrahariritik@gmail.com
        </a>
        <a href="tel:+918353986904" className="contact-box">
          <Phone /> +91 8353986904
        </a>
        <a href="https://github.com/Ritik7769" className="contact-box">
          <Github /> GitHub
        </a>
        <a href="https://linkedin.com/in/ritik-agrahari-144b672a2" className="contact-box">
          <Linkedin /> LinkedIn
        </a>
      </div>
    </section>
  );
}
