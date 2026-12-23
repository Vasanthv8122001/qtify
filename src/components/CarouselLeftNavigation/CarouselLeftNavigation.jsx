import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import styles from "./CarouselLeftNavigation.module.css";

const LeftArrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#34C94B"/><path d="M14 7l-5 5 5 5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
);

export default function CarouselLeftNavigation() {
  const swiper = useSwiper();
  const [isBeginning, setIsBeginning] = useState(swiper.isBeginning);

  useEffect(() => {
    const update = () => setIsBeginning(swiper.isBeginning);
    swiper.on("slideChange", update);
    swiper.on("update", update);
    update();
    return () => {
      swiper.off("slideChange", update);
      swiper.off("update", update);
    };
  }, [swiper]);

  return (
    <div className={styles.left}>
      {!isBeginning && (
        <button className={styles.btn} onClick={() => swiper.slidePrev()} aria-label="previous">
          <LeftArrow />
        </button>
      )}
    </div>
  );
}
