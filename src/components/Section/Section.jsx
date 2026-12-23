import { useEffect, useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

/**
 * title        – section heading
 * data         – albums or songs
 * type         – "album" | "song" (controls follows vs likes)
 * filterSource – optional async fn returning genres; enables the tabs filter
 * showToggle   – show the Collapse / Show All button (hidden for Songs)
 */
export default function Section({ title, data, type, filterSource, showToggle = true, defaultCarousel = true }) {
  const [carouselToggle, setCarouselToggle] = useState(defaultCarousel);
  const [genres, setGenres] = useState([]);
  const [selected, setSelected] = useState("all");

  useEffect(() => {
    if (filterSource) filterSource().then(setGenres);
  }, [filterSource]);

  const shown =
    selected === "all" ? data : data.filter((item) => item.genre?.key === selected);

  const renderCard = (item) => <Card data={item} type={type} />;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {showToggle && (
          <button
            className={styles.toggleText}
            onClick={() => setCarouselToggle((prev) => !prev)}
          >
            {carouselToggle ? "Show All" : "Collapse"}
          </button>
        )}
      </div>

      {filterSource && (
        <Tabs
          value={selected}
          onChange={(_, value) => setSelected(value)}
          TabIndicatorProps={{ style: { backgroundColor: "var(--color-primary)" } }}
          sx={{ marginBottom: "16px", minHeight: 36 }}
        >
          <Tab
            value="all"
            label="All"
            sx={{ color: "#fff", fontFamily: "var(--font-main)", textTransform: "none", "&.Mui-selected": { color: "var(--color-white)" } }}
          />
          {genres.map((g) => (
            <Tab
              key={g.key}
              value={g.key}
              label={g.label}
              sx={{ color: "#fff", fontFamily: "var(--font-main)", textTransform: "none", "&.Mui-selected": { color: "var(--color-white)" } }}
            />
          ))}
        </Tabs>
      )}

      {shown.length === 0 ? (
        <p>Loading...</p>
      ) : carouselToggle ? (
        <Carousel data={shown} renderComponent={renderCard} />
      ) : (
        <div className={styles.grid}>
          {shown.map((item) => (
            <div key={item.id}>{renderCard(item)}</div>
          ))}
        </div>
      )}
      <hr className={styles.divider} />
    </section>
  );
}
