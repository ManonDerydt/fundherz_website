import { Linkedin, ArrowRight } from 'lucide-react';
import { CALENDLY_URL, LINKEDIN_URL } from '../../lib/constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-fundherz-darker px-6 py-12 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="font-heading text-xl font-bold text-white">Fundherz</span>
            <p className="mt-3 text-sm leading-relaxed text-white/40">
              Conseil en levee de fonds pour startups ambitieuses. De 500K a 10M+.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/30">
              Navigation
            </h4>
            <ul className="space-y-2">
              {['Expertises', 'Simulateur', 'Processus', 'FAQ'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/30">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>contact@fundherz.fr</li>
              <li>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-fundherz-accent"
                >
                  Prendre rendez-vous
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-fundherz-accent"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/30">
              Donnez à votre projet le moyen de ses ambitions
            </h4>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#7bf2ff] px-5 py-2.5 text-sm font-semibold text-fundherz-dark transition-transform hover:scale-105"
            >
              Simuler votre levee
              <ArrowRight size={14} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-white/30 md:flex-row">
          <span>&copy; {year} Fundherz — Tous droits reserves</span>
          <div className="flex gap-4">
            <a href="#" className="transition-colors hover:text-white/60">Mentions legales</a>
            <a href="#" className="transition-colors hover:text-white/60">Politique de confidentialite</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
