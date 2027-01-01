import NextLink from 'next/link';
import {
  AuroraBackground,
  BeamsBackground,
  BentoGrid,
  BentoItem,
  Button,
  FlipWords,
  GradientBorder,
  Heading,
  HoverCardGrid,
  HoverCardItem,
  LampBackground,
  Meteors,
  PatternBackground,
  PinCard,
  Sparkles,
  Spotlight,
  TextHighlight,
  TextReveal,
  TiltCard,
  Typewriter,
  WavesBackground,
} from 'nixa-ui';

export const getServerSideProps = () => ({ props: {} });

export default function Page() {
  return (
    <main>
      <Heading as="h1">
        <TextReveal trigger="load" text="Rendered per request" />
      </Heading>
      <Heading as="h2">
        <FlipWords words={['one', 'two']} /> <Typewriter text={['three', 'four']} />{' '}
        <TextHighlight>five</TextHighlight>
      </Heading>
      <BentoGrid>
        <BentoItem title={<NextLink href="/links">Open the links page</NextLink>} />
      </BentoGrid>
      <HoverCardGrid>
        <HoverCardItem title="Rye" />
      </HoverCardGrid>
      <PinCard label="Mill Lane" title="The bakery" />
      <TiltCard>Leans</TiltCard>
      <Button>Save</Button>
      <AuroraBackground>Aurora</AuroraBackground>
      <BeamsBackground>Beams</BeamsBackground>
      <LampBackground>Lamp</LampBackground>
      <Meteors>Meteors</Meteors>
      <PatternBackground>Pattern</PatternBackground>
      <Sparkles>Sparkles</Sparkles>
      <Spotlight>Spotlight</Spotlight>
      <WavesBackground>Waves</WavesBackground>
      <GradientBorder animate="always">Border</GradientBorder>
    </main>
  );
}
