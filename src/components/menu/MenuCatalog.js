"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  Coffee,
  CupSoda,
  Croissant,
  Leaf,
  Sparkles,
  ChevronDown,
  Droplets,
} from "lucide-react";

/**
 * Ingredient color palette inspired by classic specialty coffee anatomy charts
 * & harmonized with The Third Place brand tokens.
 */
const INGREDIENT_STYLES = {
  espresso: {
    label: "Espresso",
    bg: "#3B2213",
    pattern: "radial-gradient(circle at 30% 40%, #52311C 0%, #3B2213 80%)",
    text: "#F1EBDE",
    dot: "#4E2E1A",
  },
  water: {
    label: "Water",
    bg: "#9ED4E6",
    pattern: "linear-gradient(135deg, #B3E2F2 0%, #83C3D9 100%)",
    text: "#183B47",
    dot: "#9ED4E6",
  },
  steamedMilk: {
    label: "Steamed Milk",
    bg: "#EFE3CE",
    pattern: "linear-gradient(180deg, #F6EDE0 0%, #E7D6BC 100%)",
    text: "#3A2A14",
    dot: "#EFE3CE",
  },
  milk: {
    label: "Chilled Milk",
    bg: "#F3E9D8",
    pattern: "linear-gradient(180deg, #FAF3E8 0%, #E8D9C1 100%)",
    text: "#3A2A14",
    dot: "#F3E9D8",
  },
  milkFoam: {
    label: "Milk Foam",
    bg: "#FFFDF9",
    pattern: "radial-gradient(circle at 50% 20%, #FFFFFF 0%, #F4ECE0 100%)",
    text: "#3A2A14",
    dot: "#FFFDF9",
  },
  chocolate: {
    label: "Chocolate Syrup",
    bg: "#5D331E",
    pattern: "linear-gradient(135deg, #6E3E26 0%, #4A2715 100%)",
    text: "#F1EBDE",
    dot: "#6B3B23",
  },
  caramel: {
    label: "Caramel",
    bg: "#C97A36",
    pattern: "linear-gradient(135deg, #DC8B43 0%, #B36726 100%)",
    text: "#FFFDF9",
    dot: "#C97A36",
  },
  condensedMilk: {
    label: "Condensed Milk",
    bg: "#F4D6A0",
    pattern: "linear-gradient(135deg, #FBE2B4 0%, #E6C384 100%)",
    text: "#3A2A14",
    dot: "#F4D6A0",
  },
  chai: {
    label: "Spiced Chai",
    bg: "#B56A3A",
    pattern: "linear-gradient(135deg, #C77A48 0%, #9E582B 100%)",
    text: "#FFFDF9",
    dot: "#B56A3A",
  },
  iceCream: {
    label: "Vanilla Ice Cream",
    bg: "#FCECC9",
    pattern: "radial-gradient(circle at 50% 40%, #FFF7E4 0%, #F5DDA9 100%)",
    text: "#3A2A14",
    dot: "#FCECC9",
  },
};

const MENU_SECTIONS = [
  {
    id: "hot-beverages",
    title: "Hot Beverages",
    subtitle: "Click any beverage to inspect its cup anatomy & ingredient ratios",
    Icon: Coffee,
    items: [
      {
        name: "Espresso (Single)",
        price: 450,
        isCold: false,
        recipeNote: "Pure single-shot extraction with rich hazelnut crema.",
        composition: [{ type: "espresso", pct: 100 }],
      },
      {
        name: "Espresso (Double)",
        price: 600,
        isCold: false,
        recipeNote: "Full-bodied double extraction of our house blend.",
        composition: [{ type: "espresso", pct: 100 }],
      },
      {
        name: "Espresso Macchiato",
        price: 600,
        isCold: false,
        recipeNote: "Bold espresso marked with a dollop of velvety milk foam.",
        composition: [
          { type: "espresso", pct: 80 },
          { type: "milkFoam", pct: 20 },
        ],
      },
      {
        name: "Americano",
        price: 650,
        isCold: false,
        recipeNote: "Rich espresso lengthened with hot filtered water.",
        composition: [
          { type: "espresso", pct: 30 },
          { type: "water", pct: 70 },
        ],
      },
      {
        name: "Long Black",
        price: 650,
        isCold: false,
        recipeNote: "Double ristretto poured over hot water to preserve aromatic crema.",
        composition: [
          { type: "water", pct: 70 },
          { type: "espresso", pct: 30 },
        ],
      },
      {
        name: "Cappuccino",
        price: 670,
        isCold: false,
        recipeNote: "Classic harmony of third espresso, third steamed milk, and airy foam.",
        composition: [
          { type: "espresso", pct: 33 },
          { type: "steamedMilk", pct: 33 },
          { type: "milkFoam", pct: 34 },
        ],
      },
      {
        name: "Latte",
        price: 750,
        badge: "Popular",
        isCold: false,
        recipeNote: "Smooth espresso folded into silky steamed milk with a light foam cap.",
        composition: [
          { type: "espresso", pct: 20 },
          { type: "steamedMilk", pct: 70 },
          { type: "milkFoam", pct: 10 },
        ],
      },
      {
        name: "Flat White",
        price: 750,
        badge: "House Favorite",
        isCold: false,
        recipeNote: "Higher coffee-to-milk ratio topped with thin, glossy microfoam.",
        composition: [
          { type: "espresso", pct: 25 },
          { type: "steamedMilk", pct: 70 },
          { type: "milkFoam", pct: 5 },
        ],
      },
      {
        name: "Mocha",
        price: 800,
        isCold: false,
        recipeNote: "Espresso infused with dark chocolate syrup, steamed milk, and microfoam.",
        composition: [
          { type: "chocolate", pct: 12 },
          { type: "espresso", pct: 18 },
          { type: "steamedMilk", pct: 65 },
          { type: "milkFoam", pct: 5 },
        ],
      },
      {
        name: "Caramel Macchiato",
        price: 800,
        isCold: false,
        recipeNote: "Buttery caramel layered with espresso, steamed milk, and soft foam.",
        composition: [
          { type: "caramel", pct: 10 },
          { type: "espresso", pct: 18 },
          { type: "steamedMilk", pct: 65 },
          { type: "milkFoam", pct: 7 },
        ],
      },
      {
        name: "Spanish Latte",
        price: 800,
        badge: "Signature",
        isCold: false,
        recipeNote: "Sweetened condensed milk base balanced with bold espresso and textured milk.",
        composition: [
          { type: "condensedMilk", pct: 15 },
          { type: "espresso", pct: 20 },
          { type: "steamedMilk", pct: 65 },
        ],
      },
      {
        name: "Hot Chocolate",
        price: 650,
        isCold: false,
        recipeNote: "Velvety cocoa melted into warm steamed milk with a delicate foam top.",
        composition: [
          { type: "chocolate", pct: 15 },
          { type: "steamedMilk", pct: 80 },
          { type: "milkFoam", pct: 5 },
        ],
      },
      {
        name: "Dirty Chai",
        price: 750,
        isCold: false,
        recipeNote: "Aromatic Ceylon spiced chai spiked with a shot of espresso and steamed milk.",
        composition: [
          { type: "espresso", pct: 20 },
          { type: "chai", pct: 30 },
          { type: "steamedMilk", pct: 45 },
          { type: "milkFoam", pct: 5 },
        ],
      },
    ],
  },
  {
    id: "savory-sweets",
    title: "Savory & Sweets",
    subtitle: "Flaky butter croissants, warm fillings & freshly baked cookies",
    Icon: Croissant,
    groups: [
      {
        heading: "Croissant",
        items: [
          { name: "Plain", price: 500 },
          { name: "Ham & Cheese", price: 1050, badge: "Bestseller" },
          { name: "Cheese", price: 700 },
          { name: "Egg Salad Croissant", price: 800 },
          { name: "(Add Ons)", price: 150, isAddon: true },
        ],
      },
    ],
    items: [
      { name: "Chocolate Croissant", price: 650 },
      { name: "Large Cookies", price: 450 },
    ],
  },
  {
    id: "cold-beverages",
    title: "Cold Beverages",
    subtitle: "Click any coffee to view its chilled ingredient ratios (excluding ice)",
    Icon: CupSoda,
    items: [
      {
        name: "Iced Americano",
        price: 650,
        isCold: true,
        recipeNote: "Double espresso pulled over chilled filtered water and crystal ice.",
        composition: [
          { type: "espresso", pct: 30 },
          { type: "water", pct: 70 },
        ],
      },
      {
        name: "Iced Latte",
        price: 750,
        isCold: true,
        recipeNote: "Chilled milk poured over ice and crowned with fresh espresso.",
        composition: [
          { type: "espresso", pct: 20 },
          { type: "milk", pct: 80 },
        ],
      },
      {
        name: "Iced Mocha",
        price: 800,
        isCold: true,
        recipeNote: "Rich chocolate syrup, espresso, and cold milk over ice.",
        composition: [
          { type: "chocolate", pct: 15 },
          { type: "espresso", pct: 18 },
          { type: "milk", pct: 67 },
        ],
      },
      {
        name: "Iced Spanish Latte",
        price: 800,
        badge: "Bestseller",
        isCold: true,
        recipeNote: "Our Colombo favorite—creamy condensed milk, cold milk, and espresso.",
        composition: [
          { type: "condensedMilk", pct: 15 },
          { type: "espresso", pct: 20 },
          { type: "milk", pct: 65 },
        ],
      },
      {
        name: "Iced Caramel Macchiato",
        price: 800,
        isCold: true,
        recipeNote: "Cold milk ribbons with golden caramel and a bold espresso float.",
        composition: [
          { type: "caramel", pct: 10 },
          { type: "milk", pct: 72 },
          { type: "espresso", pct: 18 },
        ],
      },
      {
        name: "Affogato",
        price: 850,
        isCold: true,
        recipeNote: "Creamy vanilla ice cream drowned in a piping-hot double espresso shot.",
        composition: [
          { type: "iceCream", pct: 60 },
          { type: "espresso", pct: 40 },
        ],
      },
      { name: "Iced Matcha Latte", price: 900 },
      {
        name: "Iced Tea",
        note: "(Lemon / Peach / Strawberry / Blueberry)",
        price: 500,
      },
      { name: "Iced Chocolate", price: 650 },
      { name: "(Boba)", price: 300, isAddon: true },
    ],
  },
  {
    id: "tea",
    title: "Tea",
    subtitle: "Ceremonial matcha, Ceylon classics & calming botanical infusions",
    Icon: Leaf,
    items: [
      { name: "Matcha Latte", price: 900, badge: "Favorite" },
      { name: "Milk Tea", price: 350 },
      { name: "Black Tea", price: 300 },
      { name: "English Breakfast", price: 300 },
      { name: "Earl Grey", price: 300 },
      { name: "Chamomile", price: 300 },
      { name: "Peppermint", price: 300 },
      { name: "Ginger", price: 300 },
      { name: "Chai Latte", price: 750 },
    ],
  },
];

/**
 * Interactive Cup Anatomy Visualizer
 * Renders an animated layered barista glass/cup + horizontal proportion bar + ingredient legend.
 */
function BeverageCompositionCard({ item }) {
  // Reverse composition for vertical cup stacking so base layers (espresso/syrup) sit at the bottom
  // and foam/toppings sit at the top of the cup.
  const cupLayers = [...item.composition].reverse();

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="overflow-hidden"
    >
      <div className="mt-2.5 mb-2 rounded-2xl bg-brown/45 border border-cream/20 p-3.5 sm:p-5 shadow-inner">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          {/* Illustrated Animated Barista Cup / Glass */}
          <div className="relative flex flex-col items-center shrink-0">
            {/* Steam wisps for hot drinks / Ice cubes badge for cold drinks */}
            {!item.isCold ? (
              <div className="flex gap-1.5 mb-1 opacity-60" aria-hidden="true">
                <span className="h-2.5 w-0.5 rounded-full bg-cream/70 animate-pulse" />
                <span className="h-3.5 w-0.5 rounded-full bg-cream/90 animate-pulse" />
                <span className="h-2.5 w-0.5 rounded-full bg-cream/70 animate-pulse" />
              </div>
            ) : (
              <span className="mb-1 rounded-full bg-sky-200/20 border border-sky-200/35 px-2 py-0.5 font-sans text-[9px] uppercase tracking-wider text-sky-100">
                Over Ice
              </span>
            )}

            <div className="relative flex items-center">
              {/* Cup Vessel */}
              <div
                className={`relative w-24 h-28 overflow-hidden border-2 border-cream/65 bg-brown/60 shadow-md flex flex-col ${
                  item.isCold
                    ? "rounded-b-2xl rounded-t-md"
                    : "rounded-b-[2.2rem] rounded-t-lg"
                }`}
              >
                {/* Floating Ice Cube Overlays for Cold Coffee */}
                {item.isCold && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 inset-x-3 z-20 flex justify-center gap-1.5 opacity-55"
                  >
                    <span className="h-3.5 w-3.5 rotate-12 rounded-sm border border-white/80 bg-white/30 backdrop-blur-[1px]" />
                    <span className="h-3.5 w-3.5 -rotate-6 rounded-sm border border-white/80 bg-white/30 backdrop-blur-[1px]" />
                  </div>
                )}

                {/* Stacked Liquid Layers */}
                {cupLayers.map((layer, index) => {
                  const style = INGREDIENT_STYLES[layer.type] || {
                    label: layer.type,
                    bg: "#C97A36",
                    pattern: "#C97A36",
                    text: "#FFF",
                  };
                  return (
                    <motion.div
                      key={layer.type + index}
                      initial={{ height: 0 }}
                      animate={{ height: `${layer.pct}%` }}
                      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
                      style={{
                        background: style.pattern || style.bg,
                        color: style.text,
                      }}
                      className="relative w-full flex items-center justify-center border-t border-black/10 first:border-t-0 overflow-hidden"
                    >
                      {layer.pct >= 14 && (
                        <span className="font-sans text-[10px] font-bold tracking-tight drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]">
                          {layer.pct}%
                        </span>
                      )}
                    </motion.div>
                  );
                })}

                {/* Glass highlight reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1.5 w-2 bg-gradient-to-r from-white/25 to-transparent"
                />
              </div>

              {/* Cup Handle for Hot Drinks */}
              {!item.isCold && (
                <div
                  aria-hidden="true"
                  className="w-3.5 h-12 -ml-0.5 rounded-r-full border-2 border-l-0 border-cream/65"
                />
              )}
            </div>

            {/* Saucer plate for hot drinks */}
            {!item.isCold && (
              <div
                aria-hidden="true"
                className="mt-1 h-1.5 w-28 rounded-full bg-cream/50"
              />
            )}
          </div>

          {/* Right Column: Ingredient Breakdown & Percentages */}
          <div className="flex-1 w-full space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Droplets className="h-3.5 w-3.5 text-[#7ED4C6]" />
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7ED4C6]">
                  Cup Composition {item.isCold ? "(Excl. Ice)" : "(100%)"}
                </span>
              </div>
            </div>

            {item.recipeNote && (
              <p className="font-sans text-xs text-cream/85 leading-relaxed">
                {item.recipeNote}
              </p>
            )}

            {/* Segmented Horizontal Percentage Bar */}
            <div className="h-3 w-full rounded-full overflow-hidden flex bg-brown/60 p-0.5 border border-cream/20">
              {item.composition.map((layer, idx) => {
                const style = INGREDIENT_STYLES[layer.type] || { bg: "#C97A36" };
                return (
                  <motion.div
                    key={layer.type + idx}
                    initial={{ width: 0 }}
                    animate={{ width: `${layer.pct}%` }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    style={{ background: style.pattern || style.bg }}
                    title={`${style.label}: ${layer.pct}%`}
                    className="h-full first:rounded-l-full last:rounded-r-full"
                  />
                );
              })}
            </div>

            {/* Ingredient Swatches & Exact Percentage Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {item.composition.map((layer) => {
                const style = INGREDIENT_STYLES[layer.type] || {
                  label: layer.type,
                  dot: "#C97A36",
                };
                return (
                  <div
                    key={layer.type}
                    className="inline-flex items-center gap-2 rounded-xl bg-cream/10 border border-cream/15 px-2.5 py-1.5 sm:px-3"
                  >
                    <span
                      className="h-3 w-3 rounded-full shrink-0 border border-white/40 shadow-xs"
                      style={{ backgroundColor: style.dot || style.bg }}
                    />
                    <span className="font-sans text-xs font-medium text-cream/95 whitespace-nowrap">
                      {style.label}
                    </span>
                    <span className="font-sans text-xs font-bold tabular-nums text-[#7ED4C6] shrink-0">
                      {layer.pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MenuRow({ item, isSelected, onToggle }) {
  const hasComposition = Array.isArray(item.composition) && item.composition.length > 0;

  return (
    <li className="py-2.5 transition-colors">
      <div
        role={hasComposition ? "button" : undefined}
        tabIndex={hasComposition ? 0 : undefined}
        aria-expanded={hasComposition ? isSelected : undefined}
        onClick={hasComposition ? onToggle : undefined}
        onKeyDown={
          hasComposition
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggle();
                }
              }
            : undefined
        }
        className={`group flex items-start sm:items-baseline justify-between gap-2 sm:gap-3 rounded-xl px-2 py-1.5 sm:py-1 -mx-2 transition-colors ${
          hasComposition
            ? "cursor-pointer hover:bg-cream/10"
            : ""
        } ${isSelected ? "bg-cream/12" : ""}`}
      >
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
          <span
            className={`font-sans text-[15px] sm:text-[17px] transition-colors ${
              item.isAddon
                ? "italic text-cream/80 font-normal"
                : isSelected
                ? "font-semibold text-[#7ED4C6]"
                : "font-medium text-cream group-hover:text-[#7ED4C6]"
            }`}
          >
            {item.name}
          </span>

          {item.badge && (
            <span className="rounded-full bg-cream/15 border border-cream/25 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-cream/90">
              {item.badge}
            </span>
          )}

          {hasComposition && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-sans text-[10px] font-medium transition-colors ${
                isSelected
                  ? "bg-[#7ED4C6] text-brown"
                  : "bg-cream/10 text-cream/75 group-hover:bg-cream/20 group-hover:text-cream"
              }`}
            >
              <span>Ratio %</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-200 ${
                  isSelected ? "rotate-180" : ""
                }`}
              />
            </span>
          )}
        </div>

        {/* Dotted Leader Line */}
        <span
          aria-hidden="true"
          className="hidden sm:block flex-1 min-w-4 border-b border-dotted border-cream/25 group-hover:border-cream/50 transition-colors translate-y-[-4px]"
        />

        {/* Price */}
        <span className="font-sans text-[15px] sm:text-[17px] font-semibold tabular-nums text-cream shrink-0 pt-0.5 sm:pt-0">
          <span className="text-xs font-normal text-cream/65 mr-1">LKR</span>
          {item.price.toLocaleString("en-LK")}
        </span>
      </div>

      {item.note && (
        <p className="font-sans text-xs text-cream/75 mt-1 pl-0.5">
          {item.note}
        </p>
      )}

      {/* Interactive Cup Composition Drawer */}
      <AnimatePresence initial={false}>
        {hasComposition && isSelected && (
          <BeverageCompositionCard item={item} />
        )}
      </AnimatePresence>
    </li>
  );
}

export default function MenuCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [activeDrink, setActiveDrink] = useState(null);

  function handleToggleDrink(name) {
    setActiveDrink((prev) => (prev === name ? null : name));
  }

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();

    return MENU_SECTIONS.filter(
      (section) => selectedCategory === "all" || section.id === selectedCategory
    )
      .map((section) => {
        if (!q) return section;

        const matchesItem = (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.note || "").toLowerCase().includes(q) ||
          section.title.toLowerCase().includes(q);

        const filteredGroups = (section.groups || [])
          .map((group) => ({
            ...group,
            items: group.items.filter(
              (item) =>
                matchesItem(item) || group.heading.toLowerCase().includes(q)
            ),
          }))
          .filter((group) => group.items.length > 0);

        const filteredItems = (section.items || []).filter(matchesItem);

        return {
          ...section,
          groups: filteredGroups,
          items: filteredItems,
        };
      })
      .filter(
        (section) =>
          (section.groups && section.groups.length > 0) ||
          (section.items && section.items.length > 0)
      );
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Quick Category Filter Pills & Instant Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-sans text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-primary text-cream shadow-sm"
                : "bg-surface text-brown/80 border border-brown/15 hover:border-primary/40 hover:text-primary"
            }`}
          >
            Full Menu Board
          </button>
          {MENU_SECTIONS.map((sec) => {
            const active = selectedCategory === sec.id;
            const Icon = sec.Icon;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(sec.id)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-2 rounded-full px-4 py-2 font-sans text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-primary text-cream shadow-sm"
                    : "bg-surface text-brown/80 border border-brown/15 hover:border-primary/40 hover:text-primary"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {sec.title}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brown/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a drink or bake..."
            aria-label="Search menu items"
            className="w-full rounded-full border border-brown/20 bg-surface pl-10 pr-4 py-2.5 font-sans text-base sm:text-sm text-brown placeholder:text-brown/45 focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Editorial Café Menu Board */}
      <div className="relative overflow-hidden rounded-3xl sm:rounded-[2.25rem] border border-brown/15 shadow-[var(--shadow-elevated)] bg-primary text-cream">
        {/* Top Cream Brand Header Strip */}
        <div className="bg-surface border-b border-brown/12 px-4 py-6 sm:px-12 sm:py-10 text-center flex flex-col items-center">
          <Image
            src="/logo/the-third-place-logo.png"
            alt="The Third Place emblem"
            width={68}
            height={68}
            className="rounded-full shadow-sm mb-3"
          />
          <p className="font-display text-3xl sm:text-4xl font-semibold text-primary tracking-tight">
            The Third Place
          </p>
          <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-terracotta mt-1">
            Not Home. Not Work. Just Right.
          </p>
        </div>

        {/* Subtle Botanical / Coffee Bean Watermark Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, #F1EBDE 2px, transparent 2.5px), radial-gradient(circle at 80% 65%, #F1EBDE 2px, transparent 2.5px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Menu Board Body */}
        <div className="relative z-10 px-3.5 py-8 sm:px-12 sm:py-14 lg:px-16">
          {/* "Menu" Script/Display Title + Interactive Hint */}
          <div className="text-center mb-10">
            <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-wide text-cream">
              Menu
            </h2>
            <div className="mt-3 mx-auto flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-cream/30" />
              <Sparkles className="h-4 w-4 text-cream/70" />
              <span className="h-px w-12 bg-cream/30" />
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#7ED4C6] mt-3">
              Tap any beverage with a <span className="font-semibold underline underline-offset-4">Ratio %</span> badge to see what goes into your cup
            </p>
          </div>

          {filteredSections.length === 0 ? (
            <div className="rounded-2xl bg-cream/10 border border-cream/20 p-10 text-center">
              <p className="font-display text-3xl text-cream">
                No matching items found
              </p>
              <p className="font-sans text-sm text-cream/75 mt-2">
                Try clearing your search or switching to Full Menu Board.
              </p>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 gap-10 lg:gap-12 ${
                filteredSections.length > 1 ? "lg:grid-cols-2" : "max-w-2xl mx-auto"
              }`}
            >
              {filteredSections.map((section) => {
                const Icon = section.Icon;
                return (
                  <section
                    key={section.id}
                    className="rounded-2xl bg-brown/15 border border-cream/15 p-4 sm:p-8 backdrop-blur-[2px] flex flex-col justify-between"
                  >
                    <div>
                      {/* Cream Ribbon Header matching the physical menu */}
                      <div className="rounded-xl bg-cream px-5 py-3 text-center shadow-sm flex items-center justify-center gap-2.5">
                        <Icon className="h-4 w-4 text-primary shrink-0" />
                        <h3 className="font-sans text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-primary">
                          {section.title}
                        </h3>
                      </div>

                      <p className="font-sans text-xs text-cream/75 text-center mt-2.5 mb-6">
                        {section.subtitle}
                      </p>

                      {/* Nested Groups (e.g. Croissant sub-items in Savory & Sweets) */}
                      {section.groups?.map((group) => (
                        <div key={group.heading} className="mb-4">
                          <p className="font-display text-2xl font-semibold text-[#7ED4C6] mb-1">
                            {group.heading}
                          </p>
                          <ul className="pl-3 sm:pl-6 border-l-2 border-cream/20 divide-y divide-cream/10">
                            {group.items.map((item) => (
                              <MenuRow
                                key={item.name}
                                item={item}
                                isSelected={activeDrink === item.name}
                                onToggle={() => handleToggleDrink(item.name)}
                              />
                            ))}
                          </ul>
                        </div>
                      ))}

                      {/* Standard Category Items */}
                      {section.items?.length > 0 && (
                        <ul className="divide-y divide-cream/10">
                          {section.items.map((item) => (
                            <MenuRow
                              key={item.name}
                              item={item}
                              isSelected={activeDrink === item.name}
                              onToggle={() => handleToggleDrink(item.name)}
                            />
                          ))}
                        </ul>
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {/* Footer Note inside Menu Board */}
          <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-3 font-sans text-xs text-cream/75">
            <span>All prices are listed in Sri Lankan Rupees (LKR).</span>
            <span>
              Approximate liquid ingredient ratios shown · Customizations available on request.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
