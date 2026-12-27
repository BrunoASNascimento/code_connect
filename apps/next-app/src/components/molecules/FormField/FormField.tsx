import { useId } from "react";
import { Input, type InputProps } from "@/components/atoms/Input/Input";
import { Label } from "@/components/atoms/Label/Label";

export interface FormFieldProps extends Omit<InputProps, "hasError"> {
  label: string;
  error?: string;
}

export function FormField({
  label,
  error,
  id,
  className = "",
  ...inputProps
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const hasError = Boolean(error);

  return (
    <div className={className}>
      <Label htmlFor={fieldId}>{label}</Label>
      <Input
        id={fieldId}
        hasError={hasError}
        aria-describedby={hasError ? errorId : inputProps["aria-describedby"]}
        {...inputProps}
      />
      {hasError ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
