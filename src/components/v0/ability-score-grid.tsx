import {formatModifier, getAbilityModifier} from '@/lib/utils'

interface AbilityScoreGridProps {
  strength: number
  dexterity: number
  constitution: number
  intelligence: number
  wisdom: number
  charisma: number
  size?: "sm" | "md" | "lg"
}

export function AbilityScoreGrid({
  strength,
  dexterity,
  constitution,
  intelligence,
  wisdom,
  charisma,
  size = "md",
}: AbilityScoreGridProps) {
  const abilities = [
    { label: "STR", value: strength },
    { label: "DEX", value: dexterity },
    { label: "CON", value: constitution },
    { label: "INT", value: intelligence },
    { label: "WIS", value: wisdom },
    { label: "CHA", value: charisma },
  ]

  const sizeClasses = {
    sm: {
      container: "grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs",
      card: "p-2",
      label: "text-[10px]",
      value: "text-sm",
      modifier: "text-[10px]",
    },
    md: {
      container: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3",
      card: "p-3",
      label: "text-xs",
      value: "text-lg",
      modifier: "text-xs",
    },
    lg: {
      container: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4",
      card: "p-4",
      label: "text-sm",
      value: "text-xl",
      modifier: "text-sm",
    },
  }

  const classes = sizeClasses[size]

  return (
    <div className={classes.container}>
      {abilities.map((stat) => (
        <div key={stat.label} className={`text-center ${classes.card} rounded-lg bg-muted/50 border border-border`}>
          <div className={`font-semibold ${classes.label} text-muted-foreground`}>{stat.label}</div>
          <div className={`font-bold ${classes.value}`}>{stat.value}</div>
          <div className={`${classes.modifier} text-[color:var(--color-fantasy-gold)]`}>
            {formatModifier(getAbilityModifier(stat.value))}
          </div>
        </div>
      ))}
    </div>
  )
}
