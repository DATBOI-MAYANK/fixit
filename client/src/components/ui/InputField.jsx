const InputField = ({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  success,
  icon: Icon,
  rightElement,
  className = "",
  ...rest
}) => {
  const stateClass = error
    ? "error"
    : success
    ? "success"
    : "";

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="form-label">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-placeholder">
            <Icon size={16} />
          </span>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`input-field ${stateClass} ${Icon ? "pl-10" : ""} ${
            rightElement ? "pr-11" : ""
          } ${className}`}
          {...rest}
        />
        {rightElement && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </span>
        )}
      </div>
      {error && (
        <p className="text-xs text-error mt-0.5 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
};

export default InputField;
