import heroImage from "../../assets/hero_headphones.svg";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>100 Thousand Songs, ad-free</h1>
        <h1>Over thousands podcast episodes</h1>
      </div>
      <img src={heroImage} alt="headphones" width={212} />
    </section>
  );
}
