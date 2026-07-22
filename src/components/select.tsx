"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Field } from "@base-ui/react/field";
import { Select as BaseSelect } from "@base-ui/react/select";
import type { z } from "zod";

type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = {
  name: string;
  title: string;
  validation: z.ZodType;
  options: SelectOption[];
  placeholder?: string;
};

function CaretUpDownIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      {...props}
      style={{ display: "block", ...props.style }}
    >
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  );
}

function CheckIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      {...props}
      style={{ display: "block", ...props.style }}
    >
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  );
}

export function Select({
  name,
  title,
  validation,
  options,
  placeholder,
}: SelectProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Field.Root invalid={!!errors[name]} className="flex flex-col gap-1.5">
      <Controller
        name={name}
        control={control}
        defaultValue=""
        rules={{
          validate: (value) => {
            const result = validation.safeParse(value);
            if (!result.success) return result.error.issues[0].message;
            return true;
          },
        }}
        render={({ field }) => (
          <BaseSelect.Root
            value={field.value || ""}
            onValueChange={(value) => field.onChange(value)}
          >
            <BaseSelect.Label className="text-sm font-medium text-zinc-700">
              {title}
            </BaseSelect.Label>
            <BaseSelect.Trigger className="flex h-10 items-center justify-between rounded-lg border border-zinc-300 px-3 text-sm text-zinc-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none data-[invalid]:border-red-500">
              <BaseSelect.Value
                className="data-[placeholder]:text-zinc-400"
                placeholder={placeholder}
              />
              <BaseSelect.Icon>
                <CaretUpDownIcon />
              </BaseSelect.Icon>
            </BaseSelect.Trigger>
            <BaseSelect.Portal>
              <BaseSelect.Positioner className="z-50" sideOffset={4}>
                <BaseSelect.Popup className="max-h-60 overflow-auto rounded-lg border border-zinc-200 bg-white shadow-lg">
                  <BaseSelect.List className="py-1">
                    {options.map((opt) => (
                      <BaseSelect.Item
                        key={opt.value}
                        value={opt.value}
                        className="grid cursor-default grid-cols-[1.25rem_1fr] items-center gap-2 px-3 py-2 text-sm text-zinc-900 outline-none select-none data-[highlighted]:bg-blue-50 data-[highlighted]:text-blue-700"
                      >
                        <BaseSelect.ItemIndicator className="col-start-1">
                          <CheckIcon />
                        </BaseSelect.ItemIndicator>
                        <BaseSelect.ItemText className="col-start-2">
                          {opt.label}
                        </BaseSelect.ItemText>
                      </BaseSelect.Item>
                    ))}
                  </BaseSelect.List>
                </BaseSelect.Popup>
              </BaseSelect.Positioner>
            </BaseSelect.Portal>
          </BaseSelect.Root>
        )}
      />
      {errors[name] && (
        <Field.Error match={true} className="text-sm text-red-600">
          {errors[name]?.message as string}
        </Field.Error>
      )}
    </Field.Root>
  );
}
