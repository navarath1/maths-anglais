import './styles.css';

export const metadata = {
  title: 'MATHS-ANGLAIS',
  description: 'Comprendre aujourd’hui. Réussir demain.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
