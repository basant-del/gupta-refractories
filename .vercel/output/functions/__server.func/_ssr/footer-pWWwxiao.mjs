import { o as __toESM } from "../_runtime.mjs";
import { A as useCart, D as SheetContent, E as SheetClose, M as allProducts, O as SheetTitle, T as Sheet, g as getProducts, k as SheetTrigger } from "./router-BIL9x3Y3.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { b as ChevronDown, l as Search, m as Menu, n as UserRound, s as ShoppingBag } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/footer-pWWwxiao.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var rooms = {
	Kitchen: [["Counter surfaces", "/products/stone"], ["Wall & floor tiles", "/products/tiles"]],
	Bathroom: [
		["All bathroom fixtures", "/products/sanitaryware"],
		["Faucets", "/products/sanitaryware/single-lever-basin-mixer"],
		["Basins", "/products/sanitaryware/counter-top-basins"],
		["Toilets", "/products/sanitaryware/wall-hung-water-closet"],
		["Showers", "/products/sanitaryware/overhead-shower-sets"]
	]
};
function Nav() {
	const [panel, setPanel] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const [items, setItems] = (0, import_react.useState)(allProducts);
	const header = (0, import_react.useRef)(null);
	const { cartCount, setIsOpen } = useCart();
	(0, import_react.useEffect)(() => {
		const close = (e) => {
			if (!header.current?.contains(e.target)) setPanel("");
		};
		const escape = (e) => {
			if (e.key === "Escape") setPanel("");
		};
		document.addEventListener("pointerdown", close);
		document.addEventListener("keydown", escape);
		return () => {
			document.removeEventListener("pointerdown", close);
			document.removeEventListener("keydown", escape);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (panel === "Search") getProducts().then(setItems);
	}, [panel]);
	const toggle = (id) => setPanel(panel === id ? "" : id);
	const roomLinks = (room) => rooms[room].map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href,
		children: label
	}, href));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		ref: header,
		className: "atelier-nav",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "/",
				className: "atelier-brand",
				"aria-label": "Gupta Refractories home",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "arch-mark",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["GUPTA", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "REFRACTORIES" })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "desktop-links",
				children: [
					Object.keys(rooms).map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						"aria-expanded": panel === room,
						onClick: () => toggle(room),
						children: [room, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 12 })]
					}, room)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/#categories",
						children: "Collections"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/#legacy",
						children: "Our Story"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "nav-actions",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Search products",
						"aria-expanded": panel === "Search",
						onClick: () => toggle("Search"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/admin",
						"aria-label": "Account",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						"aria-label": "Quotation bag, " + cartCount + " items",
						onClick: () => {
							setPanel("");
							setIsOpen(true);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {}), cartCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", { children: cartCount })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "mobile-menu",
							"aria-label": "Open navigation",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
						className: "atelier-drawer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Collections" }),
							Object.keys(rooms).map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: room }), roomLinks(room)] }, room)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#categories",
									children: "All collections"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#legacy",
									children: "Our Story"
								})
							})
						]
					})] })
				]
			}),
			panel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "nav-panel",
				children: panel === "Search" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						autoFocus: true,
						"aria-label": "Search the catalog",
						placeholder: "Search by product, brand or finish",
						value: query,
						onChange: (e) => setQuery(e.target.value)
					}),
					items.filter((p) => [
						p.name,
						p.brand,
						p.finish
					].join(" ").toLowerCase().includes(query.trim().toLowerCase())).slice(0, 8).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/products/" + p.categorySlug + "/" + p.slug,
						children: p.name
					}, p.slug)),
					!items.some((p) => [
						p.name,
						p.brand,
						p.finish
					].join(" ").toLowerCase().includes(query.trim().toLowerCase())) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "No matching products" })
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
					className: "eyebrow",
					children: panel
				}), roomLinks(panel)] })
			})
		]
	});
}
var logo_default = "/assets/logo-VaAmk5A0.jpg";
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "relative z-20 bg-ink py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo_default,
						alt: "Gupta Refractories emblem",
						width: 96,
						height: 96,
						loading: "lazy",
						className: "size-16 rounded-full bg-cream"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xs font-serif text-lg leading-snug text-cream",
						children: "Precision, craftsmanship and trust — supplied from Jhansi since 2001."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "grid grid-cols-2 gap-x-12 gap-y-3 text-[11px] tracking-[0.2em] text-cream/60 uppercase",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#legacy",
								className: "hover:text-accent",
								children: "Legacy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#products",
								className: "hover:text-accent",
								children: "Products"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#partners",
								className: "hover:text-accent",
								children: "Partners"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#clients",
								className: "hover:text-accent",
								children: "Clients"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#testimonials",
								className: "hover:text-accent",
								children: "Testimonials"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#gallery",
								className: "hover:text-accent",
								children: "Gallery"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#contact",
								className: "hover:text-accent",
								children: "Contact"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hairline mt-14" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-[10px] tracking-[0.24em] text-cream/45 uppercase",
					children: "© Gupta Refractories, Gandhi Groups — Since 2001."
				})
			]
		})
	});
}
export { Nav as n, Footer as t };
