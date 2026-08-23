function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-purple-600 hover:bg-purple-700 text-white",
    secondary:
      "bg-white/10 hover:bg-white/20 text-white",
    outline:
      "border border-white/20 hover:bg-white/10 text-white",
  };

  return (
    <button
      className={`
        px-5 py-2.5
        rounded-xl
        font-medium
        transition
        duration-200
        cursor-pointer
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
