import Link from "next/link";
import { Header, Footer } from "../components/brand";

export const metadata = {
  title: "Our Menu | Phin & Foam",
  description:
    "Explore Phin & Foam’s menu, from Bạc Xỉu to our cream favorites and rotating flavors. All drinks are 16 oz. Vietnamese roots, North Austin coffee.",
};

type Drink = {
  name: string;
  description: string;
  price: number;
  bestseller?: boolean;
};

const foam: Drink[] = [
  {
    name: "Egg Cream",
    price: 7,
    bestseller: true,
    description:
      "Egg cream, Vietnamese coffee, cocoa powder. Our little nod to Hanoi’s creamy coffee favorite.",
  },
  {
    name: "Salt Cream",
    price: 7,
    description:
      "Salted cream, Vietnamese coffee, cocoa powder. A sweet-and-salty sip inspired by Hue.",
  },
  {
    name: "Taro Cream",
    price: 7,
    description:
      "Taro cream, Vietnamese coffee, cocoa powder. Mellow, nutty, and a little cozy.",
  },
  {
    name: "Tiramisu Cream",
    price: 7,
    bestseller: true,
    description:
      "Tiramisu cream, Vietnamese coffee, cocoa powder. A little dessert with your coffee break.",
  },
];
const classics: Drink[] = [
  {
    name: "Bạc Xỉu",
    price: 6.5,
    description:
      "Milk and Vietnamese coffee. Sweet, creamy, and milk-forward—a Saigon favorite, here in Austin.",
  },
];
const rotating: Drink[] = [
  {
    name: "Banana Cream",
    price: 7,
    description:
      "Banana cream, Vietnamese coffee. A little fruity sweetness for your coffee break.",
  },
  {
    name: "Black Sesame Cream",
    price: 7,
    description:
      "Black sesame cream, Vietnamese coffee. Toasty, nutty, and worth coming back for.",
  },
  {
    name: "Ube Latte Cream",
    price: 7,
    description:
      "A creamy ube latte with mellow sweetness and a little purple personality.",
  },
];

function DrinkList({ drinks }: { drinks: Drink[] }) {
  return (
    <ul className="drink-list">
      {drinks.map((drink) => (
        <li key={drink.name}>
          <div className="drink-heading">
            <div className="drink-title">
              <h3 lang={drink.name === "Bạc Xỉu" ? "vi" : undefined}>
                {drink.name}
              </h3>
              {drink.bestseller && (
                <span className="drink-badge">Best seller</span>
              )}
            </div>
            <span className="drink-price">${drink.price.toFixed(2)}</span>
          </div>
          <p>{drink.description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function MenuPage() {
  return (
    <>
      <Header />
      <main id="main" className="wrap section menu-page">
        <div className="menu-heading">
          <p className="eyebrow">VIETNAMESE ROOTS. CREATIVE FLAVORS.</p>
          <h1>
            Our <em>menu.</em>
          </h1>
          <p>
            Phin-brewed Vietnamese coffee, house-made creams, and rotating
            flavors.
            <br />
            All served over ice.
          </p>
        </div>
        <div className="menu-columns">
          <section aria-labelledby="foam-heading">
            <p className="eyebrow">A LITTLE MORE FOAM</p>
            <h2 id="foam-heading">Our foam collection</h2>
            <p className="collection-description">
              Vietnamese coffee, topped with our house-made creams.
            </p>
            <DrinkList drinks={foam} />
          </section>
          <div className="menu-collections">
            <section aria-labelledby="classics-heading">
              <p className="eyebrow">CLOSE TO OUR ROOTS</p>
              <h2 id="classics-heading">Vietnamese classics</h2>
              <p className="collection-description">
                Familiar Vietnamese favorites. A little taste of home.
              </p>
              <DrinkList drinks={classics} />
            </section>
            <section aria-labelledby="rotating-heading">
              <p className="eyebrow">SOMETHING NEW TO LOVE</p>
              <h2 id="rotating-heading">Rotating flavors</h2>
              <p className="collection-description">
                Flavors that take turns. Find a new favorite.
              </p>
              <DrinkList drinks={rotating} />
              <p className="menu-note">
                Check each drop or pop-up for the latest lineup.
              </p>
            </section>
          </div>
        </div>
        <div className="menu-footer">
          <p>
            See something you’d love to try? Come say hi at our next coffee
            stop.
          </p>
          <Link href="/#upcoming" className="text-link">
            Find our next stop ↗
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
