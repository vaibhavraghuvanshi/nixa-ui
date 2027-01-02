import Image from 'next/image';
import NextLink from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AuroraBackground,
  Badge,
  BeamsBackground,
  BentoGrid,
  BentoItem,
  Button,
  Card,
  CardBody,
  CardHeader,
  DatePicker,
  DateRangePicker,
  FlipWords,
  GradientBorder,
  Heading,
  HoverCardGrid,
  HoverCardItem,
  Input,
  LampBackground,
  Meteors,
  PatternBackground,
  PinCard,
  Sparkles,
  Spotlight,
  Text,
  TextHighlight,
  TextReveal,
  TiltCard,
  TiltCardLayer,
  Typewriter,
  WavesBackground,
} from 'nixa-ui';
import { cn, spaceVar, tokens } from 'nixa-ui/server';

// A server component: no "use client" here on purpose
export default function Page() {
  return (
    <main className={cn('page')} style={{ padding: spaceVar(6), color: tokens.color.text }}>
      <Heading as="h1">
        <TextReveal trigger="load" text="Rendered on the server" />
      </Heading>
      <Heading as="h2">
        Bread for <FlipWords words={['breakfast', 'lunch']} />
      </Heading>
      <Text>
        <Typewriter text="Typed after hydration" speed={5} />{' '}
        <TextReveal by="character" text="Letter by letter" />{' '}
        <TextHighlight>highlighted</TextHighlight>
      </Text>
      <DatePicker label="Due" defaultValue={new Date(2026, 6, 15)} />
      <DateRangePicker
        label="Stay"
        defaultValue={{ start: new Date(2026, 6, 15), end: new Date(2026, 6, 18) }}
      />
      <BentoGrid>
        <BentoItem
          colSpan={2}
          media={<Image src="/loaf.svg" alt="A loaf of bread" width={320} height={160} />}
          title={<NextLink href="/links">Open the links page</NextLink>}
          description="The whole box is a next/link"
        />
        <BentoItem title="Plain box" />
      </BentoGrid>
      <HoverCardGrid>
        <HoverCardItem title={<NextLink href="/links">Rye</NextLink>} />
        <HoverCardItem title="Oat" />
      </HoverCardGrid>
      <PinCard label="Mill Lane" title={<NextLink href="/links">The bakery</NextLink>} />
      <TiltCard>
        <TiltCardLayer>Leans</TiltCardLayer>
      </TiltCard>
      <Card>
        <CardHeader>Order</CardHeader>
        <CardBody>
          <Badge>New</Badge>
          <Input label="Name" />
          <Button>Save</Button>
        </CardBody>
      </Card>
      <Accordion>
        <AccordionItem value="a">
          <AccordionTrigger>When do you open?</AccordionTrigger>
          <AccordionContent>At seven.</AccordionContent>
        </AccordionItem>
      </Accordion>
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
