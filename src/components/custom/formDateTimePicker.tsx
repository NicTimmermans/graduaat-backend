import { type FunctionComponent, type InputHTMLAttributes, useId } from 'react'
import { CalendarIcon } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { Controller, useFormContext } from 'react-hook-form'
import { format } from 'date-fns'
import FormError from '@/components/custom/formError'

interface DateTimePickerProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'defaultValue' | 'type'> {
  name: string
  label: string
  defaultValue?: Date | null
}

const DateTimePicker: FunctionComponent<DateTimePickerProps> = ({
                                                                  name,
                                                                  label,
                                                                  defaultValue,
                                                                  className,
                                                                  placeholder,
                                                                }) => {
  const { control } = useFormContext()
  const id = useId()

  return (
    <div className={cn('flex flex-col gap-2 mb-2 grow', className)}>
      <Label htmlFor={id}>{label}</Label>

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue ? defaultValue.toISOString() : undefined}
        render={({ field }) => {
          const value = field.value ? new Date(field.value) : undefined

          const setDate = (newDate?: Date) => {
            if (!newDate) {
              field.onChange(undefined)
              return
            }

            const next = new Date(value ?? newDate)
            next.setFullYear(
              newDate.getFullYear(),
              newDate.getMonth(),
              newDate.getDate()
            )

            field.onChange(next.toISOString())
          }

          const setTime = (hours: number, minutes: number) => {
            const next = new Date(value ?? new Date())
            next.setHours(hours, minutes, 0, 0)
            field.onChange(next.toISOString())
          }

          return (
            <>

              <input
                type="hidden"
                id={id}
                name={name}
                value={field.value ?? ''}
                readOnly
              />

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !value && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {value ? (
                      format(value, 'PPP p')
                    ) : (
                      <span>{placeholder ?? 'Pick a date & time'}</span>
                    )}
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={value}
                    onSelect={setDate}
                    autoFocus
                  />

                  {/* Time picker */}
                  <div className="flex items-center gap-2 p-3 border-t">
                    <input
                      type="number"
                      min={0}
                      max={23}
                      value={value?.getHours() ?? ''}
                      onChange={e =>
                        setTime(
                          Number(e.target.value),
                          value?.getMinutes() ?? 0
                        )
                      }
                      className="w-16 rounded border px-2 py-1 text-sm"
                    />
                    <span>:</span>
                    <input
                      type="number"
                      min={0}
                      max={59}
                      value={value?.getMinutes() ?? ''}
                      onChange={e =>
                        setTime(
                          value?.getHours() ?? 0,
                          Number(e.target.value)
                        )
                      }
                      className="w-16 rounded border px-2 py-1 text-sm"
                    />
                  </div>
                </PopoverContent>
              </Popover>
            </>
          )
        }}
      />

      <FormError path={name} />
    </div>
  )
}

export default DateTimePicker
