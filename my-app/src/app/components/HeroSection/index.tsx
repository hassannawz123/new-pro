import styles from "./HeroSection.module.scss";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  FaBriefcase,
  FaHandsHelping,
  FaBullhorn,
  FaDownload,
  FaCogs,
  FaUserCheck,
  FaCouch,
  FaGooglePlay,
  FaApple,
  FaChevronRight,
} from "react-icons/fa";

const PageHeroSection = () => {
  return (
    <section className=" bg-black px-16 flex flex-col gap-10 pb-7">
      <div className={styles.filterBar}>
        <div className={styles.filterItem}>
          <Select>
            <SelectTrigger className={styles.filterTrigger}>
              <SelectValue
                placeholder="Select Country & City"
                className={styles.filterValue}
              />
            </SelectTrigger>
            <SelectContent className={styles.filterDropdown}>
              <SelectItem value="lahore">Lahore</SelectItem>
              <SelectItem value="karachi">Karachi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className={styles.filterItem}>
          <Select>
            <SelectTrigger className={styles.filterTrigger}>
              <SelectValue
                placeholder="Select Services"
                className={styles.filterValue}
              />
            </SelectTrigger>
            <SelectContent className={styles.filterDropdown}>
              <SelectItem value="plumbing">Plumbing</SelectItem>
              <SelectItem value="electrician">Electrician</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className={styles.heroContent}>
        <div className={styles.actionList}>
          <button className={styles.actionButton}>
            <span className={styles.actionIcon}>
              <FaBriefcase />
            </span>
            <span className={styles.actionText}>Permanent Jobs</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>

          <button className={styles.actionButton}>
            <span className={styles.actionIcon}>
              <FaHandsHelping />
            </span>
            <span className={styles.actionText}>Services Offered</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>

          <button
            className={`${styles.actionButton} ${styles.actionButtonOutlined}`}
          >
            <span className={styles.actionIcon}>
              <FaBriefcase />
            </span>
            <span className={styles.actionText}>Post a Job</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>

          <button
            className={`${styles.actionButton} ${styles.actionButtonOutlined}`}
          >
            <span className={styles.actionIcon}>
              <FaBullhorn />
            </span>
            <span className={styles.actionText}>Post Services</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>
        </div>
        <div className={styles.processTimeline}>
          <div className={styles.processStep}>
            <span className={styles.processIcon}>
              <FaDownload />
            </span>
            <div className={styles.processContent}>
              <h4>Download the App</h4>
              <p>Get the “arda” home services app for free</p>
            </div>
          </div>

          <div className={styles.processStep}>
            <span className={styles.processIcon}>
              <FaCogs />
            </span>
            <div className={styles.processContent}>
              <h4>Choose a Service</h4>
              <p>Select from a wide range of services</p>
            </div>
          </div>

          <div className={styles.processStep}>
            <span className={styles.processIcon}>
              <FaUserCheck />
            </span>
            <div className={styles.processContent}>
              <h4>Select an Expert</h4>
              <p>Pick the best professional for your need</p>
            </div>
          </div>

          <div className={styles.processStep}>
            <span className={styles.processIcon}>
              <FaCouch />
            </span>
            <div className={styles.processContent}>
              <h4>Relax</h4>
              <p>Our top-rated professional will handle it</p>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.storeLinks}>
        <a href="#" className={styles.storeButton}>
          <FaGooglePlay className={styles.storeIcon} />
          <div className={styles.storeText}>
            <span className={styles.storeSubtitle}>GET IT ON</span>
            <span className={styles.storeTitle}>Google Play</span>
          </div>
        </a>

        <a href="#" className={styles.storeButton}>
          <FaApple className={styles.storeIcon} />
          <div className={styles.storeText}>
            <span className={styles.storeSubtitle}>Download on the</span>
            <span className={styles.storeTitle}>App Store</span>
          </div>
        </a>
      </div>
    </section>
  );
};

export default PageHeroSection;
