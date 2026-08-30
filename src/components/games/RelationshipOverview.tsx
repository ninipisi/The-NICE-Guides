import { useLocale } from "next-intl";
import { Heart } from "lucide-react";
import { localize } from "@/lib/localize";
import type { GameCharacter, GameRelationship } from "@/types/game";

export function RelationshipOverview({
  relationships,
  characters,
}: {
  relationships: GameRelationship[];
  characters: GameCharacter[];
}) {
  const locale = useLocale();
  const nameById = new Map(characters.map((c) => [c.id, c.name]));

  return (
    <ul className="flex flex-col gap-3">
      {relationships.map((relationship) => (
        <li
          key={relationship.id}
          className="border-border bg-bg-raised border-l-game-accent! flex items-start gap-3 rounded-[var(--radius-md)] border border-l-4 p-4"
        >
          <Heart aria-hidden="true" className="text-game-accent mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="text-fg font-medium">
              {nameById.get(relationship.between[0]) ?? relationship.between[0]}
              {" & "}
              {nameById.get(relationship.between[1]) ?? relationship.between[1]}
            </p>
            <p className="text-fg-muted text-sm">{localize(relationship.summary, locale)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
