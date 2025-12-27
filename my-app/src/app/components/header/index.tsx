import styles from "./Header.module.scss";
import { IoMdHome } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa";

const PageHeader = () => {
  return (
    <>
      <header className="flex items-center bg-black justify-between px-14 pt-10 text-center">
        <div className={styles.header_logo}>
          <img src="/images/Logo.png" alt="Logo" className="w-full" />
        </div>
        <nav className={styles.header_nav}>
          <ul className={styles.header_menue}>
            <li className={styles.header_list_list1}>
              <a href="#">
                <IoMdHome className="text-[1.2rem]" />
                Home
              </a>
            </li>
            <li className={styles.header_list}>
              <a href="#">
                <img src="/images/header-list2.png" alt="header-list2" />
                Our Services
              </a>
            </li>
            <li className={styles.header_list}>
              <a href="#">
                <img src="/images/header-list3.svg" alt="header-list3" />
                About Us
              </a>
            </li>
            <li className={styles.header_list}>
              <a href="#">
                <img src="/images/header-list4.svg" alt="header-list4" />
                Contact Us
              </a>
            </li>
            <li className={styles.header_list}>
              <a href="#">
                <img src="/images/header-list5.svg" alt="header-list5" />
                Register
                <FaAngleDown className="text-white" />
              </a>
            </li>
            <li className={styles.header_list}>
              <a href="#">
                ENG
                <img
                  src="/images/header-listflag.svg"
                  alt="header-listflag"
                  className="max-w-[2.5rem] mt-1"
                />
                <FaAngleDown className="text-white" />
              </a>
            </li>
          </ul>
        </nav>
        <button className={styles.header_list_btn}>
          <img src="/images/navBtnSvg.svg" alt="navBtnSvg" />
          Login
        </button>
      </header>
    </>
  );
};
export default PageHeader;
