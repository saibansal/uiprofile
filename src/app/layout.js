import '../components/Navbar';
import '../../style.css'; // Global styles

export const metadata = {
  title: 'Vishal Bansal | Senior UI Developer & Senior UI/UX Developer',
  description: 'Portfolio of Vishal Bansal — Senior UI & UI/UX Developer with 10+ years of experience in Front-End Development, ReactJS, AngularJS, Ionic, WordPress, and UI/UX Design.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
