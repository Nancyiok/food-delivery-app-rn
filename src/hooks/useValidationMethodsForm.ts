import { useForm, type FieldValues, type DefaultValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z, type ZodType } from "zod";

export type ShemaType = ZodType<unknown, FieldValues>

export const useValidationMethodsForm = <ZodSchema>(
  schema: ShemaType,
  defaultValues?: DefaultValues<z.infer<ZodSchema>>,
) => {
  return useForm({
    defaultValues,
    mode: "onChange",
    resolver: zodResolver(schema),
  });
};