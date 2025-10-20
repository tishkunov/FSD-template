import styles from './Avatar.module.css';

type AvatarProps = {
  src: string | undefined;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
};

export const Avatar: React.FC<AvatarProps> = ({ src, alt = 'Avatar', size = 'medium', className }) => (
  <img
    className={[styles.avatar, styles[size], className].join(' ')}
    src={src}
    alt={alt}
  />
);
