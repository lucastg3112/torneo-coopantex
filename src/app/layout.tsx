
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mundial Coopantex - Torneo de Eliminación Directa',
  description: 'Aplicación interactiva para gestionar torneos de fútbol de 32 equipos.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-white">{children}</body>
    </html>
  );
}
