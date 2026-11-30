import Link from "next/link";
import styles from "./styles.module.scss";
import LegitScriptCertificate from "../LegitScriptCertificate";
import { Image } from "react-bootstrap";
import { useRouter } from "next/router";
import { searchParamsUrl } from "../searchParams";
import { fontVars } from "../Redesign/fonts";

export default function Footer() {
  const router = useRouter();
  const currentPathname = router.asPath;
  const currentYear = new Date().getFullYear();
  const url = searchParamsUrl();
  return (
    <div className={`${styles.wrap} ${fontVars}`}>
      {currentPathname != "/sildenafil-order-flow/" &&
        currentPathname != "/questions/" &&
        currentPathname != "/landing-page-v2/" && (
          <div className={styles.disclaimerWrap}>
            <main className={styles.main}>
              To obtain ED treatments, one must undergo an online consultation
              with a healthcare provider and receive a prescription. The cost
              per dose is determined by the product and subscription plan
              selected. Pure Blue LLC is not affiliated with any manufacturers
              of the Prescription Medications mentioned, and the trademarks and
              logos belong to their respective owners. Pure Blue LLC does not
              provide advice, endorsements, or recommendations for any specific
              prescription drug, pharmacy, or other information. It is advised
              to seek medical advice before making any changes to medication or
              prescription. Pure Blue LLC is not an insurance provider or
              Medicaid/Medicare prescription drug plan. Users must pay the price
              presented during the checkout process.
            </main>
          </div>
        )}
      <footer className={styles.footer}>
        <span className={styles.glow} aria-hidden="true" />
        <div className={styles.inner}>
          <div className={styles.top}>
            <div className={styles.brandCol}>
              <Image
                src="/assets/homepage/logo-footer.png"
                height={45}
                width={210}
                fluid
                className={styles.image}
                alt="PureBlue"
              />
              <p className={styles.tagline}>
                Men&apos;s health made simpler, more convenient, and affordable.
              </p>
              <div className={styles.legit}>
                <LegitScriptCertificate />
              </div>
            </div>

            <div className={styles.telephone}>
              <p>QUESTIONS?</p>
              <Link className={styles.number} href="tel:1-888-534-8977">
                1-888-534-8977
              </Link>
              <p>PAYMENT METHODS</p>
              <div className={styles.cards}>
                <Image src="/assets/amex.jpg" height={40} width={70} alt="American Express" />
                <Image src="/assets/discover.jpg" height={40} width={70} alt="Discover" />
                <Image src="/assets/mastercard.jpg" height={40} width={70} alt="Mastercard" />
                <Image src="/assets/visa.jpg" height={40} width={70} alt="Visa" />
              </div>
            </div>

            <nav className={styles.links} aria-label="Footer">
              <Link className={styles.link} href={"/" + url}>
                Home
              </Link>
              <Link className={styles.link} href={"/about" + searchParamsUrl()}>
                About Us
              </Link>
              <Link className={styles.link} href={"/faq" + url}>
                FAQs
              </Link>
              <Link className={styles.link} href={"/contact" + url}>
                Contact Us
              </Link>
              <Link className={styles.link} href={"/login" + url}>
                LOGIN
              </Link>
              <Link className={styles.link} href={"/telehealth" + url}>
                Telehealth
              </Link>
              <Link className={styles.link} href={"/terms" + url}>
                Terms of Use
              </Link>
              <Link className={styles.link} href={"/privacy" + url}>
                Privacy Policy
              </Link>
            </nav>
          </div>

          <div className={styles.wordmark} aria-hidden="true">
            PureBlue
          </div>

          <p className={styles.copyright}>
            PureBlue. © {currentYear}. All Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
