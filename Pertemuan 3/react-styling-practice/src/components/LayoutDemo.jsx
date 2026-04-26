import styles from "../styles/Layout.module.css";
import CSSModuleCard from "./CSSModuleCard";
import StyledCard from "./StyledCard";

function LayoutDemo() {
  const sampleData = [
    {
      title: "Card 1",
      description: "Deskripsi untuk card pertama",
      category: "React",
    },
    {
      title: "Card 2",
      description: "Deskripsi untuk card kedua",
      category: "CSS",
    },
    {
      title: "Card 3",
      description: "Deskripsi untuk card ketiga",
      category: "JS",
    },
    {
      title: "Card 4",
      description: "Deskripsi untuk card keempat",
      category: "HTML",
    },
    {
      title: "Card 5",
      description: "Deskripsi untuk card kelima",
      category: "CSS",
    },
    {
      title: "Card 6",
      description: "Deskripsi untuk card keenam",
      category: "React",
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Layout Demo: Flexbox & Grid</h1>
        <p>Contoh implementasi layout menggunakan Flexbox dan Grid di React</p>
      </div>

      <h2>Flexbox Layout</h2>
      <div className={styles.flexContainer}>
        <div className={styles.flexItem}>
          <CSSModuleCard
            title="Flex Item 1"
            description="Item dalam flex container"
            category="Flex"
          />
        </div>
        <div className={styles.flexItem}>
          <CSSModuleCard
            title="Flex Item 2"
            description="Item dalam flex container"
            category="Flex"
          />
        </div>
        <div className={styles.flexItem}>
          <CSSModuleCard
            title="Flex Item 3"
            description="Item dalam flex container"
            category="Flex"
          />
        </div>
      </div>

      <h2>Grid Layout (3 kolom)</h2>
      <div className={styles.gridContainer}>
        {sampleData.slice(0, 3).map((item, index) => (
          <CSSModuleCard
            key={index}
            title={item.title}
            description={item.description}
            category={item.category}
          />
        ))}
      </div>

      <h2>Responsive Grid (auto-fit)</h2>
      <div className={styles.responsiveGrid}>
        {sampleData.map((item, index) => (
          <StyledCard
            key={index}
            title={item.title}
            description={item.description}
            category={item.category}
          />
        ))}
      </div>
    </div>
  );
}
export default LayoutDemo;
