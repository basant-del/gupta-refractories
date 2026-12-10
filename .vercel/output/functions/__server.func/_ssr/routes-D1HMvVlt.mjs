import { o as __toESM } from "../_runtime.mjs";
import { n as Nav, t as Footer } from "./footer-pWWwxiao.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { C as ArrowRight, c as ShieldCheck, r as Truck, u as RotateCcw, v as Handshake, w as ArrowLeft } from "../_libs/lucide-react.mjs";
import { B as prod_tiles_default, _ as getTestimonials, h as getPartners, i as FeaturedFixtures, m as getGallery, p as getCategories, z as prod_stone_default } from "./router-BIL9x3Y3.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-D1HMvVlt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var stories = [
	{
		title: "Form meets",
		end: "function.",
		image: "/assets/bathroom-editorial-BYrxYSAK.jpg",
		alt: "A sunlit travertine vanity with a vessel basin and brass fittings",
		label: "The Bath Collection",
		text: "Considered fixtures and sculptural ceramics for the spaces you live in.",
		href: "#products"
	},
	{
		title: "Natural",
		end: "character.",
		image: prod_stone_default,
		alt: "Natural stone surfaces",
		label: "The Stone Collection",
		text: "Explore Kota stone and granite for floors, counters and architectural details.",
		href: "/products/stone"
	},
	{
		title: "Surface",
		end: "studies.",
		image: prod_tiles_default,
		alt: "Architectural tile surfaces",
		label: "The Tile Collection",
		text: "Porcelain and vitrified surfaces for a seamless finish from wall to floor.",
		href: "/products/tiles"
	}
];
function Hero() {
	const [index, setIndex] = (0, import_react.useState)(0);
	const story = stories[index] ?? stories[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "atelier-hero",
		"aria-label": "Featured collections",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: story.image,
				alt: story.alt,
				fetchPriority: "high"
			}, story.image),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-copy",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "eyebrow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), story.label]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
						story.title,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: story.end })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: story.text }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "atelier-cta",
						href: story.href,
						children: ["Explore Collection ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 17 })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-controls",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Previous collection",
						onClick: () => setIndex((index + 2) % 3),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 15 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Next collection",
						onClick: () => setIndex((index + 1) % 3),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 15 })
					})
				]
			})
		]
	});
}
function useInView(threshold = .2) {
	const ref = (0, import_react.useRef)(null);
	const [visible, setVisible] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		const obs = new IntersectionObserver((entries) => {
			for (const entry of entries) if (entry.isIntersecting) {
				setVisible(true);
				obs.disconnect();
			}
		}, { threshold });
		obs.observe(node);
		return () => obs.disconnect();
	}, [threshold]);
	return {
		ref,
		visible
	};
}
function Reveal({ children, delay = 0, className = "" }) {
	const { ref, visible } = useInView(.15);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-visible": visible,
		style: { transitionDelay: `${delay}ms` },
		className: `reveal ${className}`,
		children
	});
}
function CountUp({ to, suffix = "" }) {
	const { ref, visible } = useInView(.4);
	const [value, setValue] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!visible) return;
		let frame = 0;
		const total = 60;
		const tick = () => {
			frame += 1;
			const eased = 1 - Math.pow(1 - frame / total, 3);
			setValue(Math.round(to * eased));
			if (frame < total) requestAnimationFrame(tick);
		};
		requestAnimationFrame(tick);
	}, [visible, to]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		ref,
		children: [value, suffix]
	});
}
var ICONS = {
	tiles: "▦",
	sanitaryware: "❍",
	refractories: "◈",
	"water-tanks": "◉",
	boards: "▤",
	"ac-sheets": "◤",
	stone: "◧",
	pipes: "≡",
	paints: "◐",
	cement: "▣"
};
function ShopByCategory() {
	const [categories, setCategories] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function load() {
			const data = await getCategories();
			if (active) {
				setCategories(data);
				setLoading(false);
			}
		}
		load();
		return () => {
			active = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "categories",
		className: "bg-[#fbf9f4] text-[#1c1917] py-24 sm:py-32 border-t border-[#e5dfd5]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.42em] uppercase text-[#a07a3e] font-semibold",
					children: "Browse Collections"
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 80,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-serif text-[clamp(2rem,5vw,3.6rem)] leading-none font-light text-[#1c1917]",
						children: "Shop by Category"
					})
				})]
			}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-center py-20 text-[#78716c] text-sm animate-pulse",
				children: "Loading categories..."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-6",
				children: categories.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 60,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/products/$category",
						params: { category: c.slug },
						className: "group block relative p-6 h-48 bg-white hover:bg-white border border-[#e5dfd5] hover:border-[#c9a05c] rounded-xl transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-3xl text-[#a07a3e] mb-4 block group-hover:scale-110 transition-transform origin-left",
							children: ICONS[c.slug] ?? "◦"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-serif text-lg font-normal text-[#1c1917] group-hover:text-[#a07a3e] transition-colors leading-snug",
							children: c.name
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] tracking-widest text-[#78716c] group-hover:text-[#1c1917] uppercase transition-colors font-medium",
							children: "Explore →"
						})]
					})
				}, c.slug))
			})]
		})
	});
}
function TestimonialCard({ item }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "group w-[300px] shrink-0 snap-start sm:w-[340px]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col justify-between border border-cream/10 bg-ink/40 p-7 transition-colors duration-200 hover:border-cream/20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: "font-serif text-5xl leading-none text-accent",
				children: "\""
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "mt-4 font-serif text-lg leading-snug font-light text-cream",
				children: item.quote
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hairline" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-[11px] tracking-[0.18em] text-cream uppercase",
						children: item.name
					}),
					item.role ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-[11px] leading-relaxed text-cream/55",
						children: item.role
					}) : null
				]
			})]
		})
	});
}
function Testimonials() {
	const scroller = (0, import_react.useRef)(null);
	const [list, setList] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getTestimonials().then((data) => {
			setList(data);
		});
	}, []);
	const nudge = (dir) => {
		scroller.current?.scrollBy({
			left: dir * 360,
			behavior: "smooth"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "testimonials",
		className: "bg-ink py-24 sm:py-36",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] tracking-[0.42em] uppercase",
				style: { color: "var(--gold-soft)" },
				children: "Testimonials"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light text-cream",
				children: ["Voices from the field.", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "italic",
					style: { color: "var(--gold-soft)" },
					children: [" ", "Built on trust."]
				})]
			})] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "group/testimonials relative mx-auto mt-14 max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					ref: scroller,
					className: "no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2",
					children: [list.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestimonialCard, { item }, item.name + index)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "w-2 shrink-0",
						"aria-hidden": true
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => nudge(-1),
					"aria-label": "Scroll testimonials left",
					className: "absolute top-[40%] left-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/testimonials:opacity-100 hover:bg-black/75 md:grid",
					children: "←"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => nudge(1),
					"aria-label": "Scroll testimonials right",
					className: "absolute top-[40%] right-2 hidden size-10 place-items-center rounded-full bg-black/55 text-cream opacity-0 backdrop-blur transition-opacity duration-200 group-hover/testimonials:opacity-100 hover:bg-black/75 md:grid",
					children: "→"
				})
			]
		})]
	});
}
function Legacy() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "legacy",
		className: "bg-background py-28 sm:py-40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
					children: "Our Legacy"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-14 lg:grid-cols-[1.1fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] font-light tracking-tight",
						children: [
							"A family name that has quietly held up",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "italic text-accent",
								children: " India's foundations"
							}),
							" since 2001."
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: 140,
						className: "space-y-6 text-sm leading-relaxed text-muted-foreground sm:text-base",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Founded in 2001 under the Gandhi Groups banner, Gupta Refractories began by supplying precision refractories to induction and blast furnaces across the Bundelkhand industrial belt." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Two decades later, the same family still signs every order — now across a full spectrum of building materials, from Italian sanitaryware to cement, granite and cladding boards. The scale has changed. The standard has not." })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hairline mt-20" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "grid grid-cols-2 gap-y-12 pt-14 lg:grid-cols-4",
					children: [
						{
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
								to: 20,
								suffix: "+"
							}),
							label: "Years of Trade"
						},
						{
							value: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountUp, {
								to: 10,
								suffix: "+"
							}),
							label: "Brand Partnerships"
						},
						{
							value: "Govt.",
							label: "& Institutional Clients"
						},
						{
							value: "Jhansi",
							label: "Uttar Pradesh, India"
						}
					].map((stat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 110,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "font-serif text-[clamp(2.4rem,5vw,3.6rem)] leading-none font-light",
							children: stat.value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-4 text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: stat.label
						})] })
					}, i))
				})
			]
		})
	});
}
function Partners() {
	const [partnerList, setPartnerList] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		getPartners().then((data) => {
			setPartnerList(data);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "partners",
		className: "relative z-20 bg-background py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
					children: "Authorized Dealerships"
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6",
					children: partnerList.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * 80,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-24 flex-col items-center justify-center rounded-lg border border-dashed border-muted-foreground/30 bg-muted/10 p-4 transition-all duration-300 hover:border-accent hover:bg-muted/20",
							children: p.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.logoUrl,
								alt: `${p.name} Logo`,
								className: "max-h-12 object-contain filter grayscale contrast-125 transition-all duration-300 hover:grayscale-0"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-serif text-sm tracking-wide text-muted-foreground/75 group-hover:text-foreground",
									children: p.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[8px] tracking-widest text-muted-foreground/40 uppercase mt-1",
									children: "[Logo Placeholder]"
								})]
							})
						})
					}, p.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto mt-16 max-w-3xl px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-center text-sm leading-relaxed text-muted-foreground",
						children: "Every product on our floor arrives through an authorized channel — with warranty, batch traceability and pricing you can hold us to."
					})
				})
			]
		})
	});
}
var award_default = "/assets/award-CMafBrmV.jpg";
function Milestone() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "relative z-20 bg-ink py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: award_default,
				alt: "Recognition trophy from the AGL Styloscope programme",
				width: 1400,
				height: 1100,
				loading: "lazy",
				className: "aspect-4/3 w-full object-cover"
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				delay: 140,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] tracking-[0.42em] uppercase",
						style: { color: "var(--gold-soft)" },
						children: "Milestones & Recognition"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mt-8 font-serif text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.08] font-light text-cream",
						children: ["Recognized among AGL's top-performing partners", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "italic",
							style: { color: "var(--gold-soft)" },
							children: " nationally."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-7 max-w-lg text-sm leading-relaxed text-cream/70",
						children: "The AGL Styloscope programme honoured our counter with its Dubai and Phuket recognition tours — an acknowledgement earned not by volume alone, but by six decades of consistent, honest trade."
					})
				]
			})]
		})
	});
}
var clients = [
	{
		short: "MES",
		full: "Military Engineer Services"
	},
	{
		short: "Indian Railways",
		full: "Ministry of Railways"
	},
	{
		short: "NBCC",
		full: "National Buildings Construction Corp."
	},
	{
		short: "UPRNNL",
		full: "U.P. Rajkiya Nirman Nigam"
	},
	{
		short: "CPWD",
		full: "Central Public Works Dept."
	},
	{
		short: "PWD",
		full: "Public Works Department"
	}
];
function Clients() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "clients",
		className: "relative z-20 bg-background py-24 sm:py-36",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
				children: "Our Clients"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light",
				children: ["Trusted by India's leading government and", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "italic text-accent",
					children: " infrastructure bodies."
				})]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-16 grid gap-px border-t border-border sm:grid-cols-2 lg:grid-cols-3",
				children: clients.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i * 80,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-border py-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-2xl font-light",
							children: c.short
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[11px] tracking-[0.18em] text-muted-foreground uppercase",
							children: c.full
						})]
					})
				}, c.short))
			})]
		})
	});
}
function Gallery() {
	const [shots, setShots] = (0, import_react.useState)([]);
	const [active, setActive] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getGallery().then((data) => {
			setShots(data);
		});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "gallery",
		className: "relative z-20 bg-ink py-24 sm:py-36",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] tracking-[0.42em] uppercase",
				style: { color: "var(--gold-soft)" },
				children: "Portfolio"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-8 max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light text-cream",
				children: "Site work, showroom and installed product."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-3 sm:auto-rows-[240px]",
				children: shots.map((shot, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setActive(i),
					className: "group relative overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: shot.src,
						alt: shot.alt,
						loading: "lazy",
						className: "size-full object-cover grayscale-[35%] transition-all duration-200 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-black/25 transition-opacity duration-200 group-hover:opacity-0" })]
				}, i))
			})]
		}), active !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			onClick: () => setActive(null),
			className: "animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: shots[active]?.src,
				alt: shots[active]?.alt ?? "",
				className: "max-h-[85svh] w-auto max-w-full object-contain"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setActive(null),
				"aria-label": "Close",
				className: "absolute top-6 right-6 text-[10px] tracking-[0.32em] text-cream/70 uppercase",
				children: "Close"
			})]
		})]
	});
}
var categories = [
	"Tiles",
	"Sanitaryware & CP Fittings",
	"Refractories",
	"Water Tanks",
	"Hilux / Hicem Boards",
	"AC Sheets",
	"Kota Stone & Granite",
	"SWG / CI Pipes",
	"Paints",
	"Cement & Putty"
];
var fieldClass = "w-full border-b border-border bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-accent";
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "relative z-20 bg-background py-24 sm:py-36",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] tracking-[0.42em] text-muted-foreground uppercase",
					children: "Enquiry"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-8 font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] font-light",
					children: ["Tell us what the site needs.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block italic text-accent",
						children: "We'll quote it honestly."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-12 space-y-8 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
						children: "Showroom"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "mt-2 leading-relaxed",
						children: [
							"Unnao Balaji Road, Jhansi,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Uttar Pradesh — 284002"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
						children: "Telephone"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "tel:+919415112872",
							className: "hover:text-accent",
							children: "+91 94151 12872"
						})
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 overflow-hidden border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
						title: "Gupta Refractories location, Jhansi",
						src: "https://www.google.com/maps?q=Unnao%20Balaji%20Road%2C%20Jhansi%2C%20Uttar%20Pradesh%20284002&output=embed",
						loading: "lazy",
						className: "h-64 w-full grayscale"
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 140,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (e) => {
						e.preventDefault();
						const form = e.currentTarget;
						const data = new FormData(form);
						const field = (k) => String(data.get(k) ?? "").trim();
						const lines = [
							"Hello Gupta Refractories, I'd like to make an enquiry.",
							"",
							`Name: ${field("name")}`,
							`Phone: ${field("phone")}`,
							...field("interest") ? [`Product interest: ${field("interest")}`] : [],
							...field("message") ? [`Message: ${field("message")}`] : []
						];
						const url = `https://wa.me/919415112872?text=${encodeURIComponent(lines.join("\n"))}`;
						window.open(url, "_blank", "noopener,noreferrer");
						form.reset();
						toast.success("Opening WhatsApp — press Send to deliver your enquiry.");
					},
					className: "space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "name",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "name",
							name: "name",
							required: true,
							className: fieldClass,
							placeholder: "Your full name"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "phone",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Phone"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "phone",
							name: "phone",
							required: true,
							type: "tel",
							className: fieldClass,
							placeholder: "+91"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "interest",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Product Interest"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "interest",
							name: "interest",
							className: fieldClass,
							defaultValue: "",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								disabled: true,
								children: "Select a category"
							}), categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c,
								children: c
							}, c))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "message",
							className: "text-[10px] tracking-[0.28em] text-muted-foreground uppercase",
							children: "Message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "message",
							name: "message",
							rows: 4,
							className: fieldClass,
							placeholder: "Quantities, timelines, site location"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "w-full bg-primary py-4 text-[10px] tracking-[0.32em] text-primary-foreground uppercase transition-colors hover:bg-accent hover:text-accent-foreground",
							children: "Send on WhatsApp"
						})
					]
				})
			})]
		})
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "atelier-home",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "assurance-strip",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), "10-Year Ceramic & Cartridge Warranty"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, {}), "Free Insured Freight Shipping"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), "30-Day Returns"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, {}), "Trade & Contractor Program"] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedFixtures, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopByCategory, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Milestone, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Partners, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clients, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legacy, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
export { Index as component };
