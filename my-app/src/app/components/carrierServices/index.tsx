"use client";
import styles from "./CarrierServices.module.scss";
import JobSlider from "./CarrierServicesSliders/JobSlider";
import Image from "next/image";
import ServicesSlider from "./CarrierServicesSliders/ServicesSlider";
export default function CarrierServicesPage() {
  return (
    <>
      <section className="flex flex-col bg-gradient-to-r from-black via-red-500 to-black pt-11">
        <div className={styles.JobSliderBtns}>
          <button className={styles.JobSliderBtn}>
            <Image
              src="/images/JobSliderBtn.svg"
              alt="logo"
              width={15}
              height={15}
              className=""
            />
            Permanent Jobs available
          </button>
          <button className="text-white bg-[rgba(124,124,123,1)] rounded-[0.6rem] px-5 py-1 text-[1rem]">
            View all
          </button>
        </div>
        <JobSlider />
        <div className="pt-16">
          <div className={styles.JobSliderBtns}>
            <button className={styles.JobSliderBtn}>
              <Image
                src="/images/JobSliderBtn.svg"
                alt="logo"
                width={15}
                height={15}
                className=""
              />
              Permanent Jobs available
            </button>
            <button className="text-white bg-[rgba(124,124,123,1)] rounded-[0.6rem] px-5 py-1 text-[1rem]">
              View all
            </button>
          </div>
        </div>
        <ServicesSlider />
      </section>
    </>
  );
}
