"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Field } from "@base-ui/react/field";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { z } from "zod";

type CheckboxProps = {
  name: string;
  title: string;
  validation: z.ZodType;
};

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

export function Checkbox({ name, title, validation }: CheckboxProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Field.Root invalid={!!errors[name]} className="flex flex-col gap-1.5">
      <Controller
        name={name}
        control={control}
        defaultValue={false}
        rules={{
          validate: (value) => {
            const result = validation.safeParse(value);
            if (!result.success) return result.error.issues[0].message;
            return true;
          },
        }}
        render={({ field }) => (
          <Field.Label className="flex items-start gap-2.5 text-sm text-zinc-700">
            <BaseCheckbox.Root
              checked={!!field.value}
              onCheckedChange={(checked) => field.onChange(checked)}
              className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border border-zinc-300 bg-white text-white data-[checked]:border-blue-600 data-[checked]:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <BaseCheckbox.Indicator className="flex data-[unchecked]:hidden">
                <CheckIcon />
              </BaseCheckbox.Indicator>
            </BaseCheckbox.Root>
            <span>{title}</span>
          </Field.Label>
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
