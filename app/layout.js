import { Prompt } from 'next/font/google';
import './globals.css';
import CustomCursor from './components/CustomCursor';

const prompt = Prompt({
  subsets: ['latin', 'thai'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-prompt',
});

export const metadata = {
  title: 'Natnaree Kludbupa',
  description: 'นักศึกษา Computer Science ที่หลงใหลในการสร้างสรรค์นวัตกรรม เน้นการพัฒนาที่ตอบโจทย์และแก้ปัญหาได้จริงในโลกดิจิทัล',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <head>
        {/* Happy Cat Kaoani Cursor */}
        <link rel="stylesheet" href="https://cdn.cursors-4u.net/cursors/animated/happy-cat-kaoani-189d875d-32.css" />
      </head>
      <body className={prompt.variable}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
