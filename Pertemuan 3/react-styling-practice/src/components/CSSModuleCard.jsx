import styles from "../styles/Card.module.css";

function CSSModuleCard({ title, description, category }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      {category && <span className={styles.category}>{category}</span>}
    </div>
  );
}
export default CSSModuleCard;
