import './globals.css';
import AppLayout from '../src/components/Layout/AppLayout';
import { SITE_NAME, SITE_URL } from '../src/config/site';

export const metadata = {
  title: {
    default: `${SITE_NAME} | Serramenti e posa professionale`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Serramenti su misura con posa certificata: infissi, tapparelle, persiane e zanzariere. Scopri i servizi MRK Ecosolution con consulenza dedicata.',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${SITE_NAME} | Serramenti e posa professionale`,
    description:
      'Serramenti su misura con posa certificata: infissi, tapparelle, persiane e zanzariere. Scopri i servizi MRK Ecosolution con consulenza dedicata.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'it_IT',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
