import Link from "next/link";
import Image from "next/image";
import { shop } from "@/lib/content";
import { HeaderNavigation } from "./header-navigation";
function BrandLogo() {
  return (
    <Link href="/" className="brand-logo" aria-label="Phin and Foam home">
      <span className="brand-logo-frame">
        <Image
          src="/images/brand/official-logo.png"
          alt="Phin & Foam Vietnamese Coffee"
          width={1448}
          height={1086}
          sizes="(max-width: 700px) 108px, 124px"
        />
      </span>
    </Link>
  );
}

export function Header() {
  return (
    <>
      <div className="announcement">
        MODERN VIETNAMESE COFFEE · NORTH AUSTIN{" "}
        <span>REAL INGREDIENTS. HOUSE-MADE CREAMS.</span>
      </div>
      <header className="header">
        <BrandLogo />
        <HeaderNavigation />
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <BrandLogo />
        <p>
          phin brewed.
          <br />
          <em>topped with a little foam.</em>
        </p>
        <div className="footer-socials">
          <span>Good coffee. Better company.</span>
          <nav aria-label="Social profiles">
            <a href={shop.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a href={shop.tiktok} target="_blank" rel="noreferrer">
              TikTok ↗
            </a>
            <a href={shop.facebook} target="_blank" rel="noreferrer">
              Facebook ↗
            </a>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Phin & Foam Coffee LLC</span>
        <span>SMALL BATCH · AUSTIN, TX</span>
        <a href={`mailto:${shop.contactEmail}`}>{shop.contactEmail}</a>
      </div>
    </footer>
  );
}
