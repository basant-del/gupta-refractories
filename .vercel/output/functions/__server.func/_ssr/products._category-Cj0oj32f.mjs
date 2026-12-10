import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { h as Outlet, m as useChildMatches, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Nav, t as Footer } from "./footer-pWWwxiao.mjs";
import { D as SheetContent, E as SheetClose, O as SheetTitle, T as Sheet, a as ProductCard, g as getProducts, k as SheetTrigger, r as Route$1 } from "./router-BIL9x3Y3.mjs";
import { o as SlidersHorizontal } from "../_libs/lucide-react.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/products._category-Cj0oj32f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CategoryLayout() {
	const { category: categorySlug } = Route$1.useParams();
	const childMatches = useChildMatches();
	if (childMatches && childMatches.length > 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryPage, {}, categorySlug);
}
function CategoryPage() {
	const { category } = Route$1.useLoaderData();
	const [products, setProducts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function load() {
			setLoading(true);
			const dbProducts = await getProducts();
			if (active) {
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
	const [selection, setSelection] = (0, import_react.useState)({});
	const [maxPrice, setMaxPrice] = (0, import_react.useState)("");
	const [sort, setSort] = (0, import_react.useState)("default");
	const facets = (0, import_react.useMemo)(() => {
		function attribute(p, key) {
			const text = [
				p.name,
				p.description,
				p.finish
			].join(" ");
			switch (key) {
				case "Brand": return p.brand;
				case "Color": return p.color;
				case "Finish": return p.finish;
				case "Dimensions": return p.size;
				case "Material": return text.match(/porcelain|ceramic|granite|steel|brass|stone|cement|fibre cement/i)?.[0].toLowerCase();
				case "Mounting type": return text.match(/wall[- ]hung|counter[- ]top|concealed|overhead|deck[- ]mounted|wall[- ]mounted/i)?.[0].toLowerCase();
				default: return p.badge === "coming_soon" ? "Coming soon" : p.badge === "out_of_stock" ? "Out of stock" : "Available";
			}
		}
		return [
			"Finish",
			"Mounting type",
			"Material",
			"Dimensions",
			"Brand",
			"Color",
			"Availability"
		].map((key) => ({
			key,
			value: (p) => attribute(p, key),
			options: [...new Set(products.map((p) => attribute(p, key)).filter((v) => !!v))].sort()
		}));
	}, [products]);
	const filtered = products.filter((p) => facets.every((f) => !selection[f.key]?.length || selection[f.key]?.includes(f.value(p) || "")) && (!maxPrice || p.price != null && p.price <= Number(maxPrice)));
	if (sort === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
	if (sort === "za") filtered.sort((a, b) => b.name.localeCompare(a.name));
	if (sort === "price") filtered.sort((a, b) => (a.price ?? 1e400) - (b.price ?? 1e400));
	const reset = () => {
		setSelection({});
		setMaxPrice("");
	};
	const filters = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "facet-list",
		children: [
			facets.filter((f) => f.options.length).map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				open: f.key === "Finish",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: f.key }), f.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					checked: !!selection[f.key]?.includes(option),
					onChange: (e) => {
						const checked = e.target.checked;
						setSelection((old) => ({
							...old,
							[f.key]: checked ? [...old[f.key] || [], option] : (old[f.key] || []).filter((v) => v !== option)
						}));
					}
				}), option] }, option))]
			}, f.key)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "Price range" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [
				"Maximum ₹",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "number",
					min: "0",
					value: maxPrice,
					onChange: (e) => setMaxPrice(e.target.value)
				})
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: reset,
				children: "Clear filters"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "catalog-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "catalog-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						children: "← Home"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: category.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: category.blurb }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "catalog-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Filters" }), filters] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "catalog-toolbar",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "filter-trigger",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 16 }), " Filters"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
									side: "left",
									className: "atelier-drawer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Filters" }),
										filters,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: "atelier-cta",
												children: [
													"Show ",
													filtered.length,
													" results"
												]
											})
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [filtered.length, " products"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									"aria-label": "Sort products",
									value: sort,
									onChange: (e) => setSort(e.target.value),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "default",
											children: "Featured"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "az",
											children: "Name A–Z"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "za",
											children: "Name Z–A"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "price",
											children: "Price low to high"
										})
									]
								})
							]
						}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Loading products…" }) : filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "atelier-grid",
							children: filtered.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { item }, item.slug))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["No products match these filters. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: reset,
							children: "Reset filters"
						})] })] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
export { CategoryLayout as component };
