import styles from './Index.module.css'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export const Input: React.FC<InputProps> = ({ label, ...props }) => (
  <label>
    {label && <span>{label}</span>}
    <input className={styles.input} {...props} />
  </label>
);
