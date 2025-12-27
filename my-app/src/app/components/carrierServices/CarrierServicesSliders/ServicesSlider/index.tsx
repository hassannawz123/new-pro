import styles from "./ServicesSlider.module.scss";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaSnowflake, FaPaintRoller } from "react-icons/fa";
import { HiChartBar } from "react-icons/hi";
import "swiper/css";

const jobs = [
  {
    title: "AC Cleaning",
    vacancies: 7874,
    image: "/images/jobSlider1.png",
    icon: <FaSnowflake />,
  },
  {
    title: "Marketing Manager",
    vacancies: 7874,
    image: "/images/jobSlider2.png",
    icon: <HiChartBar />,
  },
  {
    title: "Full Home Painting",
    vacancies: 7874,
    image: "/images/jobSlider3.png",
    icon: <FaPaintRoller />,
  },
  {
    title: "AC Cleaning",
    vacancies: 7874,
    image: "/images/jobSlider4.png",
    icon: <FaSnowflake />,
  },
  {
    title: "Marketing Manager",
    vacancies: 7874,
    image: "/images/jobSlider5.png",
    icon: <HiChartBar />,
  },
  {
    title: "Full Home Painting",
    vacancies: 7874,
    image: "/images/jobSlider6.png",
    icon: <FaPaintRoller />,
  },
];

export default function ServicesSlider() {
  return (
    <div className={styles.sliderWrapper}>
      <Swiper
        modules={[Autoplay]}
        slidesPerView="auto"
        spaceBetween={24}
        loop
        freeMode
        allowTouchMove={false}
        speed={6000}
        autoplay={{ delay: 0, disableOnInteraction: false }}
      >
        {jobs.map((job, index) => (
          <SwiperSlide key={index} className={styles.slide}>
            <div className={styles.card}>
              <Image
                src={job.image}
                alt={job.title}
                fill
                className={styles.image}
              />

              {/* TOP TITLE */}
              <div className={styles.topLabel}>
                <span className={styles.icon}>{job.icon}</span>
                <span className={styles.title}>{job.title}</span>
              </div>

              {/* BOTTOM BAR */}
              <div className={styles.bottomBar}>
                <span>Vacancies</span>
                <strong>{job.vacancies}</strong>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
