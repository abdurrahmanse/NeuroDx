import { Icon } from "@/shared/ui/icon";
import { Reveal } from "@/shared/ui/motion/reveal";
import { DeckSlider } from "@/shared/ui/sliders/deck-slider";
import type { ResearchArea } from "../domain/research-area.schema";

/** Questions as a card deck, methods as tiles, data as a list. */
export function DomainOverview({ area }: { area: ResearchArea }) {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <DeckSlider
        cards={area.questions.map((question) => ({
          id: question,
          content: (
            <div className="flex min-h-72 flex-col justify-between gap-8 p-8">
              <Icon name="question" className="size-10 text-accent" />
              <p className="text-2xl display">{question}</p>
            </div>
          ),
        }))}
      />
      <div className="space-y-8">
        <Reveal className="space-y-4">
          <h3 className="flex items-center gap-2 text-lg display">
            <Icon name="flask" className="size-5 text-accent" /> Methods
          </h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {area.methods.map((method) => (
              <li
                key={method}
                className="flex flex-col items-center gap-3 rounded-full bg-card px-3 py-6 text-center text-sm font-medium surface transition hover:-translate-y-1"
                style={{ borderRadius: "1.75rem" }}
              >
                <Icon name="lightbulb" className="size-6 text-accent" />
                {method}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="space-y-4">
          <h3 className="flex items-center gap-2 text-lg display">
            <Icon name="database" className="size-5 text-accent" /> Data involved
          </h3>
          <ul className="divide-y overflow-hidden rounded-2xl bg-card">
            {area.data.map((item) => (
              <li key={item} className="flex items-center gap-3 p-4 text-sm transition-[padding] hover:pl-6">
                <Icon name="database" className="size-4 text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
