import NextLink from 'next/link';
import { Heading, Link, LinkButton } from 'nixa-ui';

export default function Page() {
  return (
    <main>
      <Heading as="h1">Links</Heading>
      <Link asChild>
        <NextLink href="/">Home</NextLink>
      </Link>
      <LinkButton href="/">Home button</LinkButton>
    </main>
  );
}
