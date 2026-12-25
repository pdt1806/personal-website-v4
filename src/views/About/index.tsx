import { Container } from '@mantine/core';
import BeyondCode from './BeyondCode';
import Education from './Education';
import Experience from './Experience';
import WhoIAm from './WhoIAm';

const About = () => (
  <Container size="xl">
    {/* <MyBackground />
    <Divider my="xl" />
    <Education />
    <Divider my="xl" />
    <OtherAspects /> */}
    <WhoIAm />
    <Education />
    <Experience />
    <BeyondCode />
  </Container>
);

export default About;
