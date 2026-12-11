import { Container, Divider } from '@mantine/core';
import Education from './Education';
import MyBackground from './MyBackground';
import OtherAspects from './OtherAspects';

const MoreAboutMe = () => (
  <Container size="xl">
    <MyBackground />
    <Divider my="xl" />
    <Education />
    <Divider my="xl" />
    <OtherAspects />
  </Container>
);

export default MoreAboutMe;
