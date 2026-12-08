import { useState, useEffect, useRef } from "react";
import { Search, UserRound, ShoppingBag, ChevronDown, Menu } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { allProducts } from "@/data/products";
import { getSupabaseProducts } from "@/lib/supabase";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet";

const rooms = {
  Kitchen: [
    ["Counter surfaces", "/products/stone"],
    ["Wall & floor tiles", "/products/tiles"],
  ],
  Bathroom: [
    ["All bathroom fixtures", "/products/sanitaryware"],
    ["Faucets", "/products/sanitaryware/single-lever-basin-mixer"],
    ["Basins", "/products/sanitaryware/counter-top-basins"],
    ["Toilets", "/products/sanitaryware/wall-hung-water-closet"],
    ["Showers", "/products/sanitaryware/overhead-shower-sets"],
  ],
};
export function Nav() {
  const [panel, setPanel] = useState("");
  const [query, setQuery] = useState("");
  const [items, setItems] = useState(allProducts);
  const header = useRef<HTMLElement>(null);
  const { cartCount, setIsOpen } = useCart();
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setPanel("");
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanel("");
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  useEffect(() => {
    if (panel === "Search") void getSupabaseProducts().then(setItems);
  }, [panel]);
  const toggle = (id: string) => setPanel(panel === id ? "" : id);
  const roomLinks = (room: keyof typeof rooms) =>
    rooms[room].map(([label, href]) => (
      <a key={href} href={href}>
        {label}
      </a>
    ));
  return (
    <header ref={header} className="atelier-nav">
      <a href="/" className="atelier-brand" aria-label="Gupta Refractories home">
        <span className="arch-mark" aria-hidden="true">
          <i />
        </span>
        <span>
          GUPTA<small>REFRACTORIES</small>
        </span>
      </a>
      <nav className="desktop-links">
        {Object.keys(rooms).map((room) => (
          <button key={room} aria-expanded={panel === room} onClick={() => toggle(room)}>
            {room}
            <ChevronDown size={12} />
          </button>
        ))}
        <a href="/#categories">Collections</a>
        <a href="/#legacy">Our Story</a>
      </nav>
      <div className="nav-actions">
        <button
          aria-label="Search products"
          aria-expanded={panel === "Search"}
          onClick={() => toggle("Search")}
        >
          <Search />
        </button>
        <a href="/admin" aria-label="Account">
          <UserRound />
        </a>
        <button
          aria-label={"Quotation bag, " + cartCount + " items"}
          onClick={() => {
            setPanel("");
            setIsOpen(true);
          }}
        >
          <ShoppingBag />
          {cartCount > 0 && <sup>{cartCount}</sup>}
        </button>
        <Sheet>
          <SheetTrigger asChild>
            <button className="mobile-menu" aria-label="Open navigation">
              <Menu />
            </button>
          </SheetTrigger>
          <SheetContent className="atelier-drawer">
            <SheetTitle>Collections</SheetTitle>
            {Object.keys(rooms).map((room) => (
              <section key={room}>
                <strong>{room}</strong>
                {roomLinks(room as keyof typeof rooms)}
              </section>
            ))}
            <SheetClose asChild>
              <a href="/#categories">All collections</a>
            </SheetClose>
            <SheetClose asChild>
              <a href="/#legacy">Our Story</a>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
      {panel && (
        <div className="nav-panel">
          {panel === "Search" ? (
            <>
              <input
                autoFocus
                aria-label="Search the catalog"
                placeholder="Search by product, brand or finish"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {items
                .filter((p) =>
                  [p.name, p.brand, p.finish]
                    .join(" ")
                    .toLowerCase()
                    .includes(query.trim().toLowerCase()),
                )
                .slice(0, 8)
                .map((p) => (
                  <a key={p.slug} href={"/products/" + p.categorySlug + "/" + p.slug}>
                    {p.name}
                  </a>
                ))}
              {!items.some((p) =>
                [p.name, p.brand, p.finish]
                  .join(" ")
                  .toLowerCase()
                  .includes(query.trim().toLowerCase()),
              ) && <p>No matching products</p>}
            </>
          ) : (
            <>
              <strong className="eyebrow">{panel}</strong>
              {roomLinks(panel as keyof typeof rooms)}
            </>
          )}
        </div>
      )}
    </header>
  );
}
