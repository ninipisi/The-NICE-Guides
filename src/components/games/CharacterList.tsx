import Image from "next/image";
import { useLocale } from "next-intl";
import { localize } from "@/lib/localize";
import { Spoiler } from "@/components/spoiler/Spoiler";
import type { GameCharacter } from "@/types/game";

export function CharacterList({ characters }: { characters: GameCharacter[] }) {
  const locale = useLocale();

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {characters.map((character) => (
        <li
          key={character.id}
          className="border-border bg-bg-raised border-l-game-accent! flex items-start gap-3 rounded-[var(--radius-md)] border border-l-4 p-4"
        >
          {character.avatarUrl ? (
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
              <Image
                src={character.avatarUrl}
                alt={character.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
          ) : null}
          <div>
            <p className="text-fg font-semibold">{character.name}</p>
            <p className="text-fg-muted mb-1 text-xs tracking-wide uppercase">
              {localize(character.role, locale)}
            </p>
            {character.fateIsSpoiler ? (
              <Spoiler id={`char-${character.id}`}>{localize(character.summary, locale)}</Spoiler>
            ) : (
              <p className="text-fg-muted text-sm">{localize(character.summary, locale)}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
