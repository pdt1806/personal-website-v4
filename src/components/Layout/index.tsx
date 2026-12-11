import { Box } from '@mantine/core';
import Footer from '../Footer';
import { Header } from '../Header';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <Box style={{ overflowX: 'hidden' }}>{children}</Box>
      <Footer />
    </>
  );
}
