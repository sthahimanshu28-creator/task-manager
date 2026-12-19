
interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  onChange: (value: string) => void;
}

function FormInput({
  label,
  name,
  type = 'text',
  value,
  placeholder,
  error,
  required = false,
  onChange,
}: FormInputProps) {
  const errorId = `${name}-error`;

  return (
    <div className="form-input-group">
      <label htmlFor={name}>
        {label}
        {required && ' *'}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />

      {error && (
        <p id={errorId} className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormInput;
