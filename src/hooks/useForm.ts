import { useState, type ChangeEvent } from 'react';

export function useForm<T extends Record<string, any>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    const isNumber = type === 'number' || type === 'range';

    let parsedValue: any = value;
    if (isCheckbox) {
      parsedValue = (e.target as HTMLInputElement).checked;
    } else if (isNumber) {
      parsedValue = value === '' ? 0 : Number(value);
    }

    setValues((prev) => ({
      ...prev,
      [name]: parsedValue,
    }));
  };

  const setFieldValue = <K extends keyof T>(field: K, value: T[K]) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = (newValues?: Partial<T>) => {
    setValues(newValues ? { ...initialValues, ...newValues } : initialValues);
  };

  return {
    values,
    setValues,
    handleChange,
    setFieldValue,
    resetForm,
  };
}
