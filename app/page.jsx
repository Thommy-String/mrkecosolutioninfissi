import HomePage from '../src/features/home/HomePage';

export const metadata = {
  title: 'X-INFISSI: serramenti su misura a Varese',
  description:
    'Forniamo infissi, finestre e serramenti con posa interna certificata. Preventivi rapidi, rilievi precisi e assistenza post vendita X-INFISSI.',
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return <HomePage />;
}
