import Image from "next/image";
import { Footer, Header } from "./components/brand";
import Link from "next/link";
import { nextDrop, shop } from "@/lib/content";

export const metadata = {
  title: "Phin & Foam | Coffee Drops, Pop-Ups & Catering in Austin",
  description:
    "Modern Vietnamese coffee, real ingredients, and house-made creams. Meet Son and Tina, find our next North Austin coffee drop, or bring Phin & Foam to your event.",
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="wrap hero">
          <div className="hero-copy">
            <p className="eyebrow">MODERN VIETNAMESE COFFEE · NORTH AUSTIN</p>
            <h1>
              <span className="hero-title-main">phin brewed.</span>
              <span className="hero-title-bridge">topped with</span>
              <span className="hero-title-main">a little foam.</span>
            </h1>
            <p className="lead">
              Vietnamese roots. A creative streak. We’re Son & Tina, serving
              phin-brewed coffee with real ingredients and house-made creams.
              Find your usual—or your new favorite—right here in North Austin.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/menu">
                Find your favorite <span>↗</span>
              </Link>
              <a className="text-link" href="#upcoming">
                Catch our next drop ↓
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <Image
              src="/images/people/son-and-tina.webp"
              alt="Son and Tina smiling together with a Phin & Foam coffee"
              width={1400}
              height={1400}
              sizes="(max-width: 700px) 100vw, 50vw"
              preload
            />
            <figcaption>Hi, we’re Son & Tina. See you over coffee.</figcaption>
          </figure>
        </section>
        <section
          className="wrap section coffee-story"
          aria-labelledby="coffee-heading"
        >
          <div>
            <p className="eyebrow">MEET YOUR NEXT COFFEE CRUSH</p>
            <h2 id="coffee-heading">
              Rooted in tradition.
              <br />
              <em>A little playful on top.</em>
            </h2>
            <p className="lead">
              We love where Vietnamese coffee comes from. And we love seeing
              where a little creativity can take it.
            </p>
            <Link className="text-link" href="/menu">
              Explore the menu ↗
            </Link>
          </div>
          <div className="coffee-notes">
            <article>
              <span className="eyebrow">01 / THE PHIN</span>
              <h3>Good things take a drip.</h3>
              <p>
                Bold Vietnamese coffee, brewed through the phin. The starting
                point for every coffee creation.
              </p>
            </article>
            <article>
              <span className="eyebrow">02 / THE FOAM</span>
              <h3>Made by us. For your cup.</h3>
              <p>
                Real ingredients and house-made creams. From silky egg cream to
                a sweet-and-salty top, this is where we have a little fun.
              </p>
            </article>
            <article>
              <span className="eyebrow">03 / YOUR NEXT FAVORITE</span>
              <h3>Classic roots. Curious tastes.</h3>
              <p>
                A Saigon favorite today, a rotating flavor next time. There’s
                room for the familiar and the “ooh, let me try that.”
              </p>
            </article>
          </div>
        </section>
        <section className="wrap section" id="upcoming">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHERE TO FIND US</p>
              <h2>
                Your weekend called.
                <br />
                <em>It wants coffee.</em>
              </h2>
            </div>
            <p>
              Out for breakfast tacos or making your Saturday rounds? Make a
              little room for coffee. Here’s where to find us next.
            </p>
          </div>
          <div className="upcoming-grid">
            <article className="drop-card">
              <p className="eyebrow">NEXT COFFEE DROP · PICKUP</p>
              <h3>
                <time dateTime={nextDrop.dateTime}>{nextDrop.date}</time>
              </h3>
              <p className="event-year">{nextDrop.year}</p>
              <dl>
                <div>
                  <dt>Time</dt>
                  <dd>
                    {nextDrop.hours} <span>Central Time</span>
                  </dd>
                </div>
                <div>
                  <dt>Area</dt>
                  <dd>{nextDrop.location}</dd>
                </div>
              </dl>
              <p>{nextDrop.orderingNote}</p>
              <a
                className="text-link"
                href={shop.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Follow for drop details ↗
              </a>
            </article>
            <article className="popup-card">
              <p className="eyebrow">POP-UPS</p>
              <h3>
                Our next little stop?
                <br />
                <em>Coming soon.</em>
              </h3>
              <p>
                We’re looking forward to meeting more of our Austin neighbors,
                one coffee stop at a time. Confirmed dates will land here. Have
                a local shop, market, or community gathering in mind? Say hi.
              </p>
              <a className="text-link" href="/inquire">
                Let’s pop up together ↗
              </a>
            </article>
          </div>
        </section>
        <section className="events-section" id="events">
          <div className="wrap section">
            <div className="event-intro">
              <figure className="event-photo">
                <Image
                  src="/images/people/behind-the-coffee.webp"
                  alt="Son and Tina at their Phin & Foam coffee setup"
                  width={1600}
                  height={1200}
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
                <figcaption>
                  A little behind the scenes, a lot of love for coffee.
                </figcaption>
              </figure>
              <div>
                <p className="eyebrow">CATERING & PRIVATE EVENTS</p>
                <h2>
                  Your people.
                  <br />
                  <em>Our coffee.</em>
                </h2>
                <p className="lead">
                  Make coffee the part everyone talks about. Modern Vietnamese
                  coffee and house-made creams, ready to bring a little extra
                  fun to your Austin get-together.
                </p>
                <p>
                  Backyard birthday, wedding weekend, or a well-earned team
                  break—tell us what you’re planning in Austin or nearby. You’ll
                  talk directly with us, Son and Tina, about what fits.
                </p>
                <a className="button" href="/inquire">
                  Ask about your event <span>↗</span>
                </a>
              </div>
            </div>
            <div className="occasion-grid">
              <div>
                <span className="eyebrow">01 / CELEBRATE</span>
                <h3>Big days. Little moments.</h3>
                <p>
                  Weddings, birthdays, showers, and just-because get-togethers.
                  A coffee break worth sharing.
                </p>
              </div>
              <div>
                <span className="eyebrow">02 / BRING THE TEAM</span>
                <h3>Out of the usual routine.</h3>
                <p>
                  Office gatherings, team appreciation, and company
                  celebrations. Give everyone something to catch up over.
                </p>
              </div>
              <div>
                <span className="eyebrow">03 / MEET THE NEIGHBORS</span>
                <h3>A familiar face. A fresh cup.</h3>
                <p>
                  Local markets, shop openings, and neighborhood gatherings.
                  Let’s give your corner of ATX another reason to come together.
                </p>
              </div>
            </div>
            <section
              className="contact-panel"
              id="contact"
              aria-labelledby="contact-heading"
            >
              <div>
                <p className="eyebrow">LET’S MAKE IT HAPPEN</p>
                <h2 id="contact-heading">
                  Got a date in mind?
                  <br />
                  <em>Talk coffee with us.</em>
                </h2>
                <p>
                  Tell us a little about your gathering. No need to have every
                  detail figured out—we’ll work through it with you.
                </p>
                <p className="contact-signoff">
                  Your inquiry goes straight to Son & Tina. That’s us in the
                  aprons.
                </p>
              </div>
              <div className="contact-details">
                <h3>Let’s hear what you’re planning.</h3>
                <p>
                  Share your date, location, and a few details about your
                  people. We’ll get back to you to talk coffee.
                </p>
                <Link className="button" href="/inquire">
                  Tell us about your event <span>↗</span>
                </Link>
                <p className="contact-help">
                  A quick inquiry, no commitment. Your date is confirmed only
                  after we’ve worked out the details together.
                </p>
              </div>
            </section>
          </div>
        </section>
        <section className="wrap section about-section" id="about">
          <div>
            <p className="eyebrow">THE PEOPLE BEHIND THE PHIN</p>
            <h2>
              Hi, we’re
              <br />
              <em>Son & Tina.</em>
            </h2>
          </div>
          <div>
            <p>
              We’re Son and Tina, the two people behind Phin & Foam. We’re
              sharing our Vietnamese roots right here in North Austin, one
              phin-brewed cup at a time. Bold coffee, real ingredients, and
              house-made creams—that’s our starting point.
            </p>
            <p>
              Hanoi’s egg coffee, Hue’s salty sweetness, a milky Saigon
              favorite: there’s so much to love about Vietnamese coffee. We’re
              bringing those influences into our cups and making room for
              modern, creative flavors along the way.
            </p>
            <p>
              Already know your way around a phin? Trying Vietnamese coffee for
              the first time? There’s room for you here. Come say hi, tell us
              what you think, and let’s get to know each other.
            </p>
            <p className="signature">Vietnamese roots. Austin neighbors.</p>
          </div>
        </section>
        <section className="social-band">
          <p>Good coffee. Better company.</p>
          <a href={shop.instagram} target="_blank" rel="noreferrer">
            Follow the next chapter at @phinandfoam ↗
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
