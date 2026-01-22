import React, { type HTMLProps, useId } from "react"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import FormError from "@/components/custom/formError"
import { Controller, useFormContext } from "react-hook-form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

/* -------------------------------------------------------------------------- */
/*                                Prop Types                                  */
/* -------------------------------------------------------------------------- */

interface BaseProps<T> extends HTMLProps<HTMLSelectElement> {
  name: string
  label?: string
  options: T[]
  defaultValue?: string
}

interface PropsWithLabel<T extends { label: string }> {
  labelExtractor?: (option: T) => string
}

interface PropsWithoutLabel<T> {
  labelExtractor: (option: T) => string
}

interface PropsWithValue<T extends { value: string }> {
  valueExtractor?: (option: T) => string
}

interface PropsWithoutValue<T> {
  valueExtractor: (option: T) => string
}

type FormSelectProps<T> =
  (T extends { label: string }
    ? PropsWithLabel<T>
    : PropsWithoutLabel<T>) &
  (T extends { value: string }
    ? PropsWithValue<T>
    : PropsWithoutValue<T>) &
  BaseProps<T>

/* -------------------------------------------------------------------------- */
/*                               FormSelect                                   */
/* -------------------------------------------------------------------------- */

function FormSelect<T>({
                         label,
                         name,
                         className,
                         options,
                         labelExtractor,
                         valueExtractor,
                         defaultValue,
                         ...inputProps
                       }: FormSelectProps<T>) {
  const { control } = useFormContext()
  const id = useId()

  const getLabel =
    labelExtractor ??
    ((option: T) => (option as { label: string }).label)

  const getValue =
    valueExtractor ??
    ((option: T) => (option as { value: string }).value)

  return (
    <div className={cn("flex flex-col gap-2 mb-2 grow", className)}>
      <Label htmlFor={id} hidden={label === undefined}>
        {label}
      </Label>

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field }) => (
          <>

            <input
              type="hidden"
              id={id}
              name={name}
              value={field.value ?? ""}
              readOnly
            />

            <Select
              value={field.value ?? ""}
              onValueChange={field.onChange}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={inputProps.placeholder} />
              </SelectTrigger>

              <SelectContent>
                {options.map(option => {
                  const value = getValue(option)
                  return (
                    <SelectItem key={value} value={value}>
                      {getLabel(option)}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </>
        )}
      />

      <FormError path={name} />
    </div>
  )
}

export default FormSelect
