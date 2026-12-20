import { Doc, DocSection, P } from "@/components/app/doc";
import { content } from "@/lib/content";

export default function SociletScreen() {
  const s = content.socilet;
  return (
    <Doc>
      <DocSection heading={s.headline}>
        <P>{s.intro}</P>
        <P>{s.founderStory}</P>
        <P>“{s.quote}”</P>
      </DocSection>
      <DocSection heading="What Socilet promises">
        {s.promises.map((p) => (
          <P key={p}>• {p}</P>
        ))}
      </DocSection>
      <DocSection heading="How it works">
        {s.steps.map((step, i) => (
          <P key={step.title}>
            {i + 1}. {step.title}. {step.body}
          </P>
        ))}
      </DocSection>
    </Doc>
  );
}
