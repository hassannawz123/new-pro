"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { HiChartBar, HiSpeakerphone } from "react-icons/hi";
import { FaPlane, FaUniversity, FaUsers } from "react-icons/fa";

import "swiper/css";
import styles from "./JobSlider.module.scss";

const jobs = [
  {
    title: "Business Development",
    vacancies: 7874,
    image: "/images/jobSlider1.png",
    icon: <HiChartBar />,
  },
  {
    title: "Marketing Manager",
    vacancies: 7874,
    image: "/images/jobSlider2.png",
    icon: <HiSpeakerphone />,
  },
  {
    title: "Travel Consultant",
    vacancies: 7874,
    image: "/images/jobSlider3.png",
    icon: <FaPlane />,
  },
  {
    title: "Finance Director",
    vacancies: 7874,
    image: "/images/jobSlider4.png",
    icon: <FaUniversity />,
  },
  {
    title: "Development Specialist",
    vacancies: 7874,
    image: "/images/jobSlider5.png",
    icon: <FaUsers />,
  },
  {
    title: "Project Manager",
    vacancies: 7874,
    image: "/images/jobSlider6.png",
    icon: <FaUsers />,
  },
];

export default function JobSlider() {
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
