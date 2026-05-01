import styles from "../styles/Gallery.module.css";

function GalleryHeader() {
  return (
    <header className={styles.galleryHeader}>
      <div className={styles.headerContent}>
        <span className={styles.subTitle}>Image Gallery</span>
        <h1>Eksplorasi dan Temukan Gambar Favoritmu</h1>
        <p>
          Berbagai macam kategori foto yang menarik dengan desain yang modern
          dan estetis, menampilkan keindahan visual dari berbagai tema dan gaya
          fotografi.
        </p>
      </div>
    </header>
  );
}

export default GalleryHeader;
