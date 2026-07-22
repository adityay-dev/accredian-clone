const quickLinks = ["Home", "Programs", "About", "Contact"];
const socials = ["X", "LinkedIn", "Instagram"];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 px-6 py-12 text-slate-300 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:justify-between">
        <div className="max-w-sm">
          <div className="text-2xl font-semibold text-white">Accredian</div>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            Empowering professionals with modern learning experiences that lead
            to strong careers and lasting growth.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="transition hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>hello@accredian.com</li>
              <li>+1 (800) 555-0147</li>
              <li>Remote-first, global</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white">Follow</h3>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              {socials.map((social) => (
                <a
                  key={social}
                  href="#"
                  className="rounded-full border border-slate-700 px-3 py-2 transition hover:border-sky-500 hover:text-white"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Accredian. All rights reserved.</p>
        <p>Designed for ambitious learners</p>
      </div>
    </footer>
  );
}
