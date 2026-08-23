function Input({
  label,
  placeholder,
  type = "text",
  className = "",
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-sm font-medium text-white/80">
          {label}
        </label>
      )}

      <input
        type={type}
        placeholder={placeholder}
        className={`
          w-full
          px-4 py-3
          rounded-xl
          bg-white/5
          border border-white/10
          text-white
          placeholder:text-white/30
          outline-none
          focus:border-purple-500
          focus:ring-2
          focus:ring-purple-500/20
          transition
          ${className}
        `}
        {...props}
      />
    </div>
  );
}

export default Input;
