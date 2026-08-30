import { useLocale, useTranslations } from "next-intl";
import { AlertTriangle, Check, MapPin, Play } from "lucide-react";
import { localize } from "@/lib/localize";
import { Badge } from "@/components/ui/Badge";
import { SpoilerBlock } from "@/components/spoiler/SpoilerBlock";
import { cn } from "@/lib/utils";
import type { GuideChapter } from "@/types/guide";

export function stepKey(chapterId: string, stepId: string) {
  return `${chapterId}:${stepId}`;
}

interface GuideStepListProps {
  chapters: GuideChapter[];
  isCompleted: (key: string) => boolean;
  toggleStep: (key: string) => void;
  hydrated: boolean;
}

export function GuideStepList({ chapters, isCompleted, toggleStep, hydrated }: GuideStepListProps) {
  const locale = useLocale();
  const t = useTranslations("guideDetail");

  return (
    <div className="flex flex-col gap-10">
      {chapters.map((chapter, chapterIndex) => (
        <section key={chapter.id} id={chapter.id} aria-labelledby={`${chapter.id}-heading`}>
          <h2
            id={`${chapter.id}-heading`}
            className="text-fg border-game-accent mb-4 border-l-4 pl-3 text-xl font-bold"
          >
            {t("chapterLabel", { number: chapterIndex + 1 })} · {localize(chapter.title, locale)}
          </h2>
          <ol className="flex flex-col gap-4">
            {chapter.steps.map((step, stepIndex) => {
              const key = stepKey(chapter.id, step.id);
              const done = hydrated && isCompleted(key);
              const body = (
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-fg font-medium">
                      {t("stepLabel", { number: stepIndex + 1 })}: {localize(step.title, locale)}
                    </p>
                    {step.optional ? <Badge variant="neutral">{t("optionalBadge")}</Badge> : null}
                  </div>
                  <p className="text-fg-muted mt-1 text-sm whitespace-pre-line">
                    {localize(step.body, locale)}
                  </p>
                  {step.warning ? (
                    <p className="bg-warning-soft text-fg mt-2 flex items-start gap-2 rounded-[var(--radius-sm)] p-2 text-sm">
                      <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                      {localize(step.warning, locale)}
                    </p>
                  ) : null}
                  {step.choices && step.choices.length > 0 ? (
                    <div className="mt-3 flex flex-col gap-2">
                      {step.choices.map((choiceBlock, choiceIndex) => (
                        <div key={choiceIndex} className="flex flex-wrap items-center gap-2">
                          <Badge variant="game" className="shrink-0">
                            {choiceBlock.character}
                          </Badge>
                          <div className="flex flex-wrap gap-1.5">
                            {choiceBlock.options.map((option, optionIndex) => (
                              <span
                                key={optionIndex}
                                className="border-border-strong bg-bg-muted text-fg rounded-[var(--radius-full)] border px-2.5 py-1 text-xs"
                              >
                                {localize(option, locale)}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {step.collectibles && step.collectibles.length > 0 ? (
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {step.collectibles.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="text-fg-muted flex items-start gap-2 text-sm"
                        >
                          <MapPin
                            aria-hidden="true"
                            className="text-game-accent mt-0.5 h-4 w-4 shrink-0"
                          />
                          <span className="whitespace-pre-line">{localize(item, locale)}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {step.videoUrl ? (
                    <a
                      href={step.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-border-strong bg-bg-muted text-fg hover:border-game-accent mt-3 flex items-center gap-2 rounded-[var(--radius-md)] border p-3 text-sm"
                    >
                      <Play aria-hidden="true" className="text-game-accent h-5 w-5 shrink-0" />
                      {step.videoLabel ? localize(step.videoLabel, locale) : step.videoUrl}
                    </a>
                  ) : null}
                </div>
              );

              return (
                <li
                  key={step.id}
                  className={cn(
                    "border-border bg-bg-raised border-l-game-accent! flex gap-3 rounded-[var(--radius-md)] border border-l-4 p-4",
                    done && "border-success! border-l-success!",
                  )}
                >
                  <label className="flex cursor-pointer items-start gap-3">
                    <span className="sr-only">
                      {step.isSpoiler
                        ? t("stepLabel", { number: stepIndex + 1 })
                        : localize(step.title, locale)}
                    </span>
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleStep(key)}
                      className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-success)]"
                    />
                  </label>
                  <div className="flex-1">
                    {step.isSpoiler ? <SpoilerBlock id={key}>{body}</SpoilerBlock> : body}
                  </div>
                  {done ? (
                    <Check
                      aria-hidden="true"
                      className="text-success h-5 w-5 shrink-0 self-start"
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
