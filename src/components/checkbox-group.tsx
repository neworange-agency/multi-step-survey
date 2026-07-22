"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Field } from "@base-ui/react/field";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import type { z } from "zod";

type CheckboxOption = {
  label: string;
  value: string;
};

type CheckboxGroupProps = {
  name: string;
  title: string;
  validation: z.ZodType;
  options: CheckboxOption[];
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

export function CheckboxGroup({
  name,
  title,
  validation,
  options,
}: CheckboxGroupProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Field.Root invalid={!!errors[name]} className="flex flex-col gap-2">
      <span className="text-sm font-medium text-zinc-700">{title}</span>
      <Controller
        name={name}
        control={control}
        defaultValue={[]}
        rules={{
          validate: (value) => {
            const result = validation.safeParse(value);
            if (!result.success) return result.error.issues[0].message;
            return true;
          },
        }}
        render={({ field }) => (
          <BaseCheckboxGroup
            value={(field.value as string[]) || []}
            onValueChange={(value) => field.onChange(value)}
            className="flex flex-col gap-2"
          >
            {options.map((opt) => {
              const checked = ((field.value as string[]) || []).includes(
                opt.value
              );
              return (
                <label
                  key={opt.value}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm text-zinc-700 transition-colors hover:bg-zinc-50 ${
                    checked
                      ? "border-blue-500 bg-blue-50"
                      : "border-zinc-200"
                  }`}
                >
                  <Checkbox.Root
                    value={opt.value}
                    className="flex size-4 shrink-0 items-center justify-center rounded border border-zinc-300 bg-white text-white data-[checked]:border-blue-600 data-[checked]:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  >
                    <Checkbox.Indicator className="flex data-[unchecked]:hidden">
                      <CheckIcon />
                    </Checkbox.Indicator>
                  </Checkbox.Root>
                  {opt.label}
                </label>
              );
            })}
          </BaseCheckboxGroup>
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
