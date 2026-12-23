import Chip from "@mui/material/Chip";
import styles from "./Card.module.css";

// type: "album" shows follows, "song" shows likes
export default function Card({ data, type }) {
  const { image, title, follows, likes } = data;
  const label = type === "song" ? `${likes} Likes` : `${follows} Follows`;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
        <div className={styles.bottom}>
          <Chip
            label={label}
            size="small"
            sx={{
              backgroundColor: "var(--color-black)",
              color: "var(--color-white)",
              fontFamily: "var(--font-main)",
              fontSize: "10px",
              height: "22px",
            }}
          />
        </div>
      </div>
      <p className={styles.title}>{title}</p>
    </div>
  );
}
