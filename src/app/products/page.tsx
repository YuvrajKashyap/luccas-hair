import { contactLinks } from "@/data/business";
import { TrackableLink } from "@/components/ui/trackable-link";
import { backgroundStyle } from "@/lib/background";
import productsBackground from "../../../assets/mockups/products/products-background-asset.png";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Products",
  description:
    "Premium grooming products are coming soon to Lucca's Hair in The Colony, TX.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div
      className="products-page"
      style={backgroundStyle(productsBackground, "--products-hero-image")}
    >
      <section className="products-hero" aria-label="Lucca's Hair product preview" />

      <section className="products-coming-soon" aria-labelledby="products-heading">
        <div className="products-coming-soon__inner">
          <p className="products-kicker">Coming Soon</p>
          <h1 id="products-heading">
            Great products take time.
            <br />
            Ours are on the way.
          </h1>
          <span className="products-title-rule" aria-hidden="true" />
          <p className="products-coming-soon__copy">
            Looking for the right finish for your cut? Ask Lucca which products suit your
            hair and how to use them.
          </p>
          <TrackableLink
            href={contactLinks.text}
            eventName="product_interest_click"
            metadata={{ placement: "products_recommendation" }}
            className="home-button home-button--secondary"
          >
            Ask about products
          </TrackableLink>
        </div>
      </section>
    </div>
  );
}
