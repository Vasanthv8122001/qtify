import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import styles from "./CarouselRightNavigation.module.css";

const RightArrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#34C94B"/><path d="M10 7l5 5-5 5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
);

export default function CarouselRightNavigation() {
  const swiper = useSwiper();
  const [isEnd, setIsEnd] = useState(swiper.isEnd);

  useEffect(() => {
    const update = () => setIsEnd(swiper.isEnd);
    swiper.on("slideChange", update);
    swiper.on("update", update);
    swiper.on("resize", update);
    update();
    return () => {
      swiper.off("slideChange", update);
      swiper.off("update", update);
      swiper.off("resize", update);
    };
  }, [swiper]);

  return (
    <div className={styles.right}>
      {!isEnd && (
        <button className={`${styles.btn} swiper-button-next-custom`} onClick={() => swiper.slideNext()} aria-label="next">
          <RightArrow />
        </button>
      )}
    </div>
  );
}
