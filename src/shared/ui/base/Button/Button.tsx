import styles from "./Button.module.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "small" | "medium" | "large";
  variant?: "primary" | "secondary";
};

export const Button: React.FC<ButtonProps> = ({
  children,
  size = "medium",
  variant = "primary",
  ...props
}) => (
  <button
    className={[
      styles.button,
      styles[size],
      styles[variant],
      props.disabled ? styles.disabled : "",
    ].join(" ")}
    {...props}
  >
    {children}
  </button>
);
