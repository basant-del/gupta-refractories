import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, ArrowUpRight } from "lucide-react";
import { type Category, type Product, categories, COLOR_SWATCHES } from "@/data/products";
import { useCart } from "@/hooks/use-cart";
import { getSupabaseProducts } from "@/lib/supabase";
import sanitary from "@/assets/prod-sanitary.jpg";
import toilet from "@/assets/fixture-0.jpg";
import basin from "@/assets/fixture-1.jpg";
import faucet from "@/assets/fixture-2.jpg";
import shower from "@/assets/fixture-4.jpg";
import spray from "@/assets/fixture-5.jpg";

const fixturePhotos: Record<string, string> = {
  "wall-hung-water-closet": toilet,
  "counter-top-basins": basin,
  "single-lever-basin-mixer": faucet,
  "overhead-shower-sets": shower,
  "health-faucets-angle-valves": spray,
};
export function productPhoto(item: Product) {
  return item.image === sanitary && item.slug !== "concealed-cistern-systems"
    ? fixturePhotos[item.slug] || item.image
    : item.image;
}
export function displayPrice(item: Product) {
  return item.price == null ? "Price on request" : "₹" + item.price.toLocaleString("en-IN");
}
const samples = [
  ["Matte Black", "#343433"],
  ["Brushed Gold", "#b49a68"],
  ["Chrome", "#c7cbcb"],
  ["Brushed Nickel", "#9e9d93"],
] as const;
export function ProductCard({ item }: { item: Product }) {
  const [preview, setPreview] = useState("");
  const { addToCart } = useCart();
  const unavailable = item.badge === "out_of_stock" || item.badge === "coming_soon";
  const fitting = item.categorySlug === "sanitaryware" && /chrome|metal/i.test(item.finish || "");
  return (
    <article className="atelier-card">
      <div className="card-image">
        <Link
          to="/products/$category/$product"
          params={{ category: item.categorySlug, product: item.slug }}
        >
          <img src={productPhoto(item)} alt={item.name} loading="lazy" />
        </Link>
        {preview && (
          <div
            className="finish-preview"
            style={{ backgroundColor: samples.find(([s]) => s === preview)?.[1] }}
          >
            <span>{preview} sample</span>
          </div>
        )}
        {item.badge && <small>{item.badge.replaceAll("_", " ")}</small>}
        <button
          className="quick-add"
          disabled={unavailable}
          aria-label={"Quick add " + item.name}
          onClick={() => addToCart(item)}
        >
          <Plus size={14} />
          Quick Add
        </button>
      </div>
      <div className="card-meta">
        <span className="eyebrow">{item.brand}</span>
        <span>{displayPrice(item)}</span>
      </div>
      <Link
        className="card-name"
        to="/products/$category/$product"
        params={{ category: item.categorySlug, product: item.slug }}
      >
        {item.name}
      </Link>
      <div className="finish-line">
        {fitting
          ? samples.map(([name, color]) => (
              <button
                key={name}
                title={"Preview " + name + " sample"}
                aria-label={"Preview " + name + " sample"}
                aria-pressed={preview === name}
                onClick={() => setPreview(preview === name ? "" : name)}
              >
                <i style={{ background: color }} />
              </button>
            ))
          : item.color && <i style={{ background: COLOR_SWATCHES[item.color] || "#bcbab4" }} />}
        <span>{item.finish || item.color}</span>
      </div>
    </article>
  );
}
export function CategoryRow({ category }: { category: Category }) {
  return (
    <section className="catalog-section">
      <h2>{category.name}</h2>
      <div className="atelier-grid">
        {category.items.map((item) => (
          <ProductCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
const groups = ["All fixtures", "Faucets", "Basins", "Toilets", "Showers"];
const patterns = [/./, /mixer|faucet/i, /basins|sink/i, /closet|cistern|toilet/i, /shower/i];
export function FeaturedFixtures() {
  const [group, setGroup] = useState(0);
  const [items, setItems] = useState(
    categories.find((c) => c.slug === "sanitaryware")?.items || [],
  );
  useEffect(() => {
    void getSupabaseProducts().then((data) =>
      setItems(data.filter((p) => p.categorySlug === "sanitaryware")),
    );
  }, []);
  const order = [
    "single-lever-basin-mixer",
    "counter-top-basins",
    "overhead-shower-sets",
    "wall-hung-water-closet",
  ];
  const visible = [...items]
    .sort(
      (a, b) =>
        (order.includes(a.slug) ? order.indexOf(a.slug) : 99) -
        (order.includes(b.slug) ? order.indexOf(b.slug) : 99),
    )
    .filter((item) => (patterns[group] ?? /./).test(item.name))
    .slice(0, 4);
  return (
    <section id="products" className="catalog-section">
      <div className="catalog-heading">
        <div>
          <p className="eyebrow">
            <i />
            The fixture edit
          </p>
          <h2>Selected fixtures</h2>
        </div>
        <a href="/products/sanitaryware">
          View all fixtures <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="catalog-tabs">
        {groups.map((name, i) => (
          <button key={name} aria-pressed={i === group} onClick={() => setGroup(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className="atelier-grid">
        {visible.map((item) => (
          <ProductCard key={item.slug} item={item} />
        ))}
      </div>
      {!visible.length && <p>No fixtures in this selection.</p>}
    </section>
  );
}
