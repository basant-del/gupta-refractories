import { useMemo, useState, useEffect } from "react";
import { createFileRoute, Link, notFound, Outlet, useChildMatches } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { ProductCard } from "@/components/site/product-row";
import { type Category, type Product } from "@/data/products";
import { getSupabaseProducts, getSupabaseCategories } from "@/lib/supabase";
import { canonicalLink, absoluteUrl, jsonLd, breadcrumbSchema, SITE_NAME } from "@/lib/seo";
import { SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/products/$category")({
  loader: async ({ params }) => {
    const cats = await getSupabaseCategories();
    const matched = cats.find((c) => c.slug === params.category);
    if (matched) {
      return {
        category: {
          slug: matched.slug,
          name: matched.name,
          blurb: matched.blurb || "",
          items: [],
        },
      };
    }
    const { getCollection } = await import("@/data/products");
    const coll = getCollection(params.category);
    if (!coll) throw notFound();
    return { category: coll };
  },
  head: ({ loaderData, params, matches }) => {
    // The product route (child) supplies its own canonical + schema.
    const isLeaf = !matches.some((m) => (m.routeId as string) === "/products/$category/$product");
    const path = `/products/${params.category}`;
    const name = loaderData?.category.name ?? "Products";
    const title = `${name} — Gupta Refractories, Jhansi`;
    const description =
      loaderData?.category.blurb ??
      "Building materials and industrial refractories distributed from Jhansi since 2001.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: absoluteUrl(path) },
        { property: "og:site_name", content: SITE_NAME },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: isLeaf ? [canonicalLink(path)] : [],
      scripts: isLeaf
        ? [
            jsonLd(
              breadcrumbSchema([
                { name: "Home", path: "/" },
                { name, path },
              ]),
            ),
          ]
        : [],
    };
  },
  component: CategoryLayout,
});

function CategoryLayout() {
  const { category: categorySlug } = Route.useParams();
  const childMatches = useChildMatches();
  if (childMatches && childMatches.length > 0) {
    return <Outlet />;
  }
  return <CategoryPage key={categorySlug} />;
}

function CategoryPage() {
  const { category } = Route.useLoaderData() as { category: Category };
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Load products from Supabase/fallback
  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      const dbProducts = await getSupabaseProducts();
      if (active) {
        // Filter by category
        const filtered = dbProducts.filter((p) => p.categorySlug === category.slug);
        setProducts(category.items.length ? category.items : filtered);
        setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [category]);

  const [selection, setSelection] = useState<Record<string, string[]>>({});
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("default");
  const facets = useMemo(() => {
    function attribute(p: Product, key: string) {
      const text = [p.name, p.description, p.finish].join(" ");
      switch (key) {
        case "Brand":
          return p.brand;
        case "Color":
          return p.color;
        case "Finish":
          return p.finish;
        case "Dimensions":
          return p.size;
        case "Material":
          return text
            .match(/porcelain|ceramic|granite|steel|brass|stone|cement|fibre cement/i)?.[0]
            .toLowerCase();
        case "Mounting type":
          return text
            .match(
              /wall[- ]hung|counter[- ]top|concealed|overhead|deck[- ]mounted|wall[- ]mounted/i,
            )?.[0]
            .toLowerCase();
        default:
          return p.badge === "coming_soon"
            ? "Coming soon"
            : p.badge === "out_of_stock"
              ? "Out of stock"
              : "Available";
      }
    }
    return [
      "Finish",
      "Mounting type",
      "Material",
      "Dimensions",
      "Brand",
      "Color",
      "Availability",
    ].map((key) => ({
      key,
      value: (p: Product) => attribute(p, key),
      options: [
        ...new Set(products.map((p) => attribute(p, key)).filter((v): v is string => !!v)),
      ].sort(),
    }));
  }, [products]);
  const filtered = products.filter(
    (p) =>
      facets.every(
        (f) => !selection[f.key]?.length || selection[f.key]?.includes(f.value(p) || ""),
      ) &&
      (!maxPrice || (p.price != null && p.price <= Number(maxPrice))),
  );
  if (sort === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") filtered.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "price") filtered.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  const reset = () => {
    setSelection({});
    setMaxPrice("");
  };
  const filters = (
    <div className="facet-list">
      {facets
        .filter((f) => f.options.length)
        .map((f) => (
          <details key={f.key} open={f.key === "Finish"}>
            <summary>{f.key}</summary>
            {f.options.map((option) => (
              <label key={option}>
                <input
                  type="checkbox"
                  checked={!!selection[f.key]?.includes(option)}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setSelection((old) => ({
                      ...old,
                      [f.key]: checked
                        ? [...(old[f.key] || []), option]
                        : (old[f.key] || []).filter((v) => v !== option),
                    }));
                  }}
                />
                {option}
              </label>
            ))}
          </details>
        ))}
      <details>
        <summary>Price range</summary>
        <label>
          Maximum ₹{" "}
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </label>
      </details>
      <button onClick={reset}>Clear filters</button>
    </div>
  );
  return (
    <main className="catalog-page">
      <Nav />
      <div className="catalog-section">
        <Link to="/">← Home</Link>
        <h1>{category.name}</h1>
        <p>{category.blurb}</p>
        <div className="catalog-layout">
          <aside>
            <h3>Filters</h3>
            {filters}
          </aside>
          <section>
            <div className="catalog-toolbar">
              <Sheet>
                <SheetTrigger asChild>
                  <button className="filter-trigger">
                    <SlidersHorizontal size={16} /> Filters
                  </button>
                </SheetTrigger>
                <SheetContent side="left" className="atelier-drawer">
                  <SheetTitle>Filters</SheetTitle>
                  {filters}
                  <SheetClose asChild>
                    <button className="atelier-cta">Show {filtered.length} results</button>
                  </SheetClose>
                </SheetContent>
              </Sheet>
              <span>{filtered.length} products</span>
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="default">Featured</option>
                <option value="az">Name A–Z</option>
                <option value="za">Name Z–A</option>
                <option value="price">Price low to high</option>
              </select>
            </div>
            {loading ? (
              <p>Loading products…</p>
            ) : filtered.length ? (
              <div className="atelier-grid">
                {filtered.map((item) => (
                  <ProductCard key={item.slug} item={item} />
                ))}
              </div>
            ) : (
              <p>
                No products match these filters. <button onClick={reset}>Reset filters</button>
              </p>
            )}
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
