"use client";

import { useFormContext } from "react-hook-form";
import { Field } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import type { z } from "zod";

type InputProps = {
  name: string;
  title: string;
  validation: z.ZodType;
  placeholder?: string;
  type?: string;
};

export function Input({
  name,
  title,
  validation,
  placeholder,
  type = "text",
}: InputProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <Field.Root invalid={!!errors[name]} className="flex flex-col gap-1.5">
      <Field.Label className="text-sm font-medium text-zinc-700">
        {title}
      </Field.Label>
      <BaseInput
        type={type}
        placeholder={placeholder}
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none data-[invalid]:border-red-500"
        {...register(name, {
          validate: (value) => {
            const result = validation.safeParse(value);
            if (!result.success) return result.error.issues[0].message;
            return true;
          },
        })}
      />
      {errors[name] && (
        <Field.Error match={true} className="text-sm text-red-600">
          {errors[name]?.message as string}
        </Field.Error>
      )}
    </Field.Root>
  );
}
