import styles from "./styles.module.scss";

type Props = {
  title?: string;
};

export const Header = ({ title = "Заказ услуг" }: Props) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>{title}</h1>
      </div>
    </header>
  );
};
