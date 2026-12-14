import { Container } from "./ui";

type Props = {
  title: string;
  lede?: string;
};

/** Page title and an optional lede under it. */
export function PageHeader({ title, lede }: Props) {
  return (
    <header className="pb-16 pt-32 md:pb-20 md:pt-40">
      <Container>
        <h1 className="display max-w-6xl">{title}</h1>
        {lede && <p className="mt-8 max-w-2xl text-muted">{lede}</p>}
      </Container>
    </header>
  );
}
