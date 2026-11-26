const FormError = ({ message }) => {
  if (!message) return null;
  return (
    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-error text-sm flex items-start gap-2 animate-fade-in">
      <span className="mt-0.5">⚠</span>
      <span>{message}</span>
    </div>
  );
};

export default FormError;
