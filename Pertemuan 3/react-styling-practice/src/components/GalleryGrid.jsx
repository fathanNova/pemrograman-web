import GalleryHeader from "./GalleryHeader";
import GalleryCard from "./GalleryCard";
import styles from "../styles/Gallery.module.css";
import kulinerImg from "../assets/kuliner.jpg";
import kotaImg from "../assets/pemandangan-kota.jpg";
import budayaImg from "../assets/budaya.jpg";
import wisataImg from "../assets/wisata.jpg";
import hewanImg from "../assets/pet-snake.jpg";
import gunungImg from "../assets/gunung.jpg";

const galleryItems = [
  {
    title: "Menjelajahi Gunung",
    description:
      "Pemandangan alam yang menyejukkan dengan berbagai flora dan keindahan pegunungan yang memukau.",
    category: "Nature",
    image: gunungImg,
  },
  {
    title: "Hewan Eksotis",
    description:
      "Berbagai spesies hewan langka dan menarik yang hidup di habitat asli mereka.",
    category: "Animal",
    image: hewanImg,
  },
  {
    title: "Kuliner Lokal",
    description:
      "Makanan khas dari berbagai daerah dengan cita rasa yang menggugah selera dan keunikan budaya kuliner.",
    category: "Food",
    image: kulinerImg,
  },
  {
    title: "Kearifan Budaya",
    description:
      "Tradisi dan budaya dari berbagai daerah, menampilkan keindahan seni, tarian, dan warisan budaya yang unik.",
    category: "Culture",
    image: budayaImg,
  },
  {
    title: "Potret Kota",
    description:
      "Pemandangan kota dengan arsitektur modern dan kehidupan perkotaan yang penuh warna.",
    category: "Portrait",
    image: kotaImg,
  },
  {
    title: "Wisata Sejarah",
    description:
      "Destinasi wisata yang kaya akan sejarah dan cerita menarik dari masa lalu dengan keindahan arsitektur yang khas.",
    category: "Travel",
    image: wisataImg,
  },
];

function GalleryGrid() {
  return (
    <div className={styles.container}>
      <GalleryHeader />
      <section className={styles.gridSection}>
        {galleryItems.map((item, index) => (
          <GalleryCard key={index} item={item} />
        ))}
      </section>
    </div>
  );
}

export default GalleryGrid;
