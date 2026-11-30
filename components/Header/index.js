import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Container, Image, Navbar, Nav } from "react-bootstrap";
import styles from "./styles.module.scss";
import { useRouter } from "next/router";
import { searchParamsUrl } from "../searchParams";
import { fontVars } from "../Redesign/fonts";

export default function Header(props) {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const sentToLogin = () => {
    props.logout();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => {
    setExpanded(false);
  }, [router.asPath]);

  const isActive = (path) =>
    path === "/" ? router.pathname === "/" : router.pathname.startsWith(path);

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/faq", label: "FAQs" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <Navbar
        sticky="top"
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
        className={`${styles.container} ${scrolled ? styles.scrolled : ""} ${fontVars}`}
      >
        <Container className={styles.navbar}>
          <Link href={"/" + searchParamsUrl()} className={styles.brand}>
            <Image
              src="/assets/homepage/logo.png"
              alt="PureBlue Telehealth"
              className={styles.logo}
            />
          </Link>
          <div className={styles.tablet}>
            <Navbar.Toggle aria-controls="basic-navbar-nav" className={styles.toggleBtn}>
              <span className={`${styles.burger} ${expanded ? styles.burgerOpen : ""}`} aria-hidden="true">
                <span />
                <span />
              </span>
              <span className="visually-hidden">Menu</span>
            </Navbar.Toggle>
          </div>
          <Navbar.Collapse id="basic-navbar-nav" className={styles.collapse}>
            <Nav className={styles.nav}>
              <div className={styles.pill}>
                {links.map((l) => (
                  <Link
                    key={l.href}
                    className={`${styles.link} ${isActive(l.href) ? styles.active : ""}`}
                    href={l.href + searchParamsUrl()}
                    passHref
                  >
                    {l.label}
                  </Link>
                ))}
                {props.header ? (
                  <Link
                    className={`${styles.link} ${isActive("/account") ? styles.active : ""}`}
                    href={"/account" + searchParamsUrl()}
                    passHref
                  >
                    Account
                  </Link>
                ) : (
                  ""
                )}
              </div>
              {props.header ? (
                <button type="button" className={styles.loginBtn} onClick={sentToLogin}>
                  {props.header ? "LOGOUT" : "LOGIN"}
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.loginBtn}
                  onClick={() => {
                    router.push("/login");
                  }}
                >
                  <span className={styles.loginDot} aria-hidden="true" />
                  LOGIN
                </button>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}
