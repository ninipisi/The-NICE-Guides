"use client";

import { useGuideProgress } from "@/lib/progress/useGuideProgress";
import { SpoilerScope } from "@/components/spoiler/SpoilerContext";
import { RevealAllControl } from "@/components/spoiler/RevealAllControl";
import { GuideProgressPanel } from "./GuideProgressPanel";
import { GuideStepList } from "./GuideStepList";
import { GuideTOC } from "./GuideTOC";
import type { GuideChapter } from "@/types/guide";

interface GuideInteractiveProps {
  guideSlug: string;
  chapters: GuideChapter[];
  totalSteps: number;
}

export function GuideInteractive({ guideSlug, chapters, totalSteps }: GuideInteractiveProps) {
  const progress = useGuideProgress(guideSlug, totalSteps);

  return (
    <SpoilerScope>
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="flex flex-col gap-4 lg:sticky lg:top-20 lg:self-start">
          <GuideTOC chapters={chapters} />
          <GuideProgressPanel
            totalSteps={progress.totalSteps}
            completedCount={progress.completedCount}
            percent={progress.percent}
            hydrated={progress.hydrated}
            onReset={progress.resetProgress}
          />
        </aside>
        <div className="flex flex-col gap-6">
          <div className="flex justify-end">
            <RevealAllControl />
          </div>
          <GuideStepList
            chapters={chapters}
            isCompleted={progress.isCompleted}
            toggleStep={progress.toggleStep}
            hydrated={progress.hydrated}
          />
        </div>
      </div>
    </SpoilerScope>
  );
}
