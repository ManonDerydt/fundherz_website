import { Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Logo / Nom */}

        <div className="text-lg font-semibold tracking-tight uppercase">
          Fundherz
        </div>

        {/* Navigation */}

        <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70">
          <a href="#histoire" className="hover:text-white transition-colors">
            Histoire
          </a>

          <a href="#fonctionnement" className="hover:text-white transition-colors">
            Fonctionnement
          </a>

          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>

          <a href="#team" className="hover:text-white transition-colors">
            Équipe
          </a>
        </div>

        {/* Linkedin */}

        <a
          href="https://www.linkedin.com/company/fundherz/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-110 transition"
        >
          <Linkedin className="w-5 h-5 text-black" />
        </a>
      </div>

      {/* Bottom */}

      <div className="mt-10 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Fundherz — Tous droits réservés
      </div>
    </footer>
  );
}