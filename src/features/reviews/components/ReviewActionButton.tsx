import type { LucideIcon } from "lucide-react";
import type { MouseEvent } from "react";

import { HintTooltip } from "@/shared/components/common/HintTooltip.tsx";
import { Button } from "@/shared/components/ui/button.tsx";
import { cn } from "@/shared/lib/utils.ts";

const TONE_CLASSES = {
  blue: "text-blue-600 hover:bg-blue-50 hover:text-blue-700",
  green: "text-green-600 hover:bg-green-50 hover:text-green-700",
  red: "text-red-600 hover:bg-red-50 hover:text-red-700",
} as const;

interface ReviewActionButtonProps {
  label: string;
  icon: LucideIcon;
  tone: keyof typeof TONE_CLASSES;
  /** Text next to the icon; without it the label becomes a hint. */
  showLabel: boolean;
  disabled: boolean;
  onClick: () => void;
}

export const ReviewActionButton = ({
  label,
  icon: Icon,
  tone,
  showLabel,
  disabled,
  onClick,
}: ReviewActionButtonProps) => {
  // The table row itself opens the review card — don't trigger it.
  const handleClick = (event: MouseEvent) => {
    event.stopPropagation();
    onClick();
  };

  if (showLabel) {
    return (
      <Button
        size="sm"
        variant="outline"
        className={TONE_CLASSES[tone]}
        disabled={disabled}
        onClick={handleClick}
      >
        <Icon />
        {label}
      </Button>
    );
  }

  return (
    <HintTooltip hint={label}>
      <Button
        size="icon"
        variant="ghost"
        className={cn("shrink-0", TONE_CLASSES[tone])}
        aria-label={label}
        disabled={disabled}
        onClick={handleClick}
      >
        <Icon />
      </Button>
    </HintTooltip>
  );
};
