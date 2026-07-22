import './globals.css';

export const metadata = {
  title: 'Accredian Enterprise',
  description: 'A polished, responsive landing page clone for Accredian Enterprise built with Next.js and Tailwind CSS.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-slate-900">{children}</body>
    </html>
  );
}
