import './globals.css';

export const metadata = {
  title: 'Reyhan (Clazepl) — Web Developer & AI Workflow Builder',
  description: 'Portofolio Reyhan: web development, sistem AI multi-role, Toolsku, dan Muse Hub.',
};

export default function RootLayout({children}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
