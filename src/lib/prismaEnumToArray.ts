export function prismaEnumToArray(enumInput: Record<string, string>): {value: string; label: string}[] {
  return Object.keys(enumInput).map(key => ({value: key, label: enumInput[key]}))
}
