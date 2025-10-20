import styles from "./Card.module.css";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
};

export const Card: React.FC<CardProps> = ({
  children,
  className,
  onClick,
  hoverable,
}) => (
  <div
    className={[
      styles.card,
      hoverable ? styles.hoverable : "",
      className || "",
    ].join(" ")}
    onClick={onClick}
  >
    {children}
  </div>
);
