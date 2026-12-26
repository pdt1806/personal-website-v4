import { Box } from '@mantine/core';
import Footer from '../Footer';
import { Navbar } from '../Navbar';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <Box component="main" style={{ overflowX: 'hidden' }}>
        {children}
      </Box>
      <Footer />
    </>
  );
}
