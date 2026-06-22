type Variant = "primary" | "secondary";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[#c97c54] text-white hover:bg-[#b86a44] focus-visible:ring-[#c97c54]",
  secondary:
    "bg-[#fdf9f1] text-[#a85f3c] ring-1 ring-[#e3c3ac] hover:bg-orange-50 focus-visible:ring-[#c97c54]",
};

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
}: Props) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f1d3bb] ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;
