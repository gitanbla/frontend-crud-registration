import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = { title: 'Registration Kuliah' };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}