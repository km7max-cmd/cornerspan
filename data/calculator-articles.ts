import { articleImages } from "./article-images";
import { planningArticles } from "./planning-articles";
import { roofPitchArticle } from "./roof-pitch-article";
import { lShapedRoomArticle } from "./l-shaped-room-article";

export type ArticleTable = { caption: string; headers: string[]; rows: string[][] };

export type CalculatorArticle = {
 seoTitle?: string;
 imageAlt?: string;
 imageCaption?: string;
 exampleLink?: { href: string; label: string };
 slug:string; title:string; description:string; category:string; tags:string[]; calculatorHref:string; publishedAt:string; modifiedAt:string; intro:string[]; formula:string; example:string[][]; sections:{id:string;title:string;paragraphs:string[];bullets?:string[];table?:ArticleTable}[]; mistakes:string[]; faqs:{question:string;answer:string}[]; sources:{label:string;href:string}[]; image:string|null; related:string[];
};

const articles: CalculatorArticle[] = [
  roofPitchArticle,
  lShapedRoomArticle,
  ...planningArticles,
  {
    "slug": "paver-calculation-guide",
    "title": "US Paver Calculation Guide: Patio Sizes, Waste & Base Materials",
    "description": "Learn how to perform a precise paver calculation for patios and walkways. Compare US paver sizes (4x8, 6x9, 12x12), waste allowances, gravel base depth, and worked examples.",
    "category": "Landscaping",
    "tags": [
      "paver",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/paver",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-29",
    "intro": [
      "A successful paver calculation ensures you purchase the exact quantity of units required for your patio without running short mid-project. For instance, a 10x10 patio needs 110 pavers if each covers one square foot and you allow 10% for cuts, whereas 4x8-inch units require 495 pavers for the same area.",
      "Piece count is only half the shopping decision. A smaller paver might look economical per piece but requires significantly more units per square foot. Start by determining installed coverage, then account for laying patterns and cutting losses before visiting the supplier.",
      "This guide covers standard US paver dimensions, coverage tables, waste allowances for straight and curved layouts, recommended gravel base depths, and two complete worked examples including a 12x16 patio."
    ],
    "formula": "Pavers to order = round up [patio area ÷ paver coverage × (1 + waste % ÷ 100)]",
    "example": [
      [
        "Patio",
        "10 ft × 10 ft",
        "100 sq ft"
      ],
      [
        "Paver face",
        "12 in × 12 in ÷ 144",
        "1 sq ft"
      ],
      [
        "With 10% allowance",
        "100 ÷ 1 × 1.10",
        "110 pavers"
      ],
      [
        "At $2 per paver",
        "110 × $2",
        "$220"
      ]
    ],
    "sections": [
      {
        "id": "paver-sizes-and-coverage",
        "title": "Paver Calculation for Common US Patio Sizes",
        "paragraphs": [
          "Different paver formats yield drastically different unit counts per square foot. Selecting the right size affects both installation labor and aesthetic proportions.",
          "The reference table below outlines net coverage and unit requirements for 100 square feet across five standard US paver formats, before cutting waste."
        ],
        "table": {
          "caption": "Net coverage per paver and units needed for 100 square feet across common US paver sizes, before cutting allowance.",
          "headers": ["Paver Style", "Nominal Dimensions (in)", "Sq Ft per Paver", "Net Pavers per 100 Sq Ft", "Pavers with 10% Waste"],
          "rows": [
            ["Standard Brick", "4 × 8", "0.22", "450", "495"],
            ["Square Paver", "6 × 6", "0.25", "400", "440"],
            ["Cobble / Rectangle", "6 × 9", "0.375", "267", "294"],
            ["Patio Slab", "12 × 12", "1.00", "100", "110"],
            ["Stepping Stone", "16 × 16", "1.78", "56", "62"]
          ]
        }
      },
      {
        "id": "waste-and-base-depth",
        "title": "Executing Your Paver Calculation: Waste and Base Materials",
        "paragraphs": [
          "Accurate material planning requires factoring in both cutting waste and foundational subbase depth to prevent settling and frost heaving.",
          "Consider these key installation parameters when budgeting your project:"
        ],
        "bullets": [
          "Waste allowance: Add 5% to 10% for straight running bond patterns, and 10% to 15% for herringbone, diagonal, or curved patio edges.",
          "Crushed gravel base depth: Excavate and install 4 to 6 inches of compacted crushed aggregate (such as dense-grade aggregate or ¾-inch minus) for standard residential pedestrian patios.",
          "Bedding sand depth: Lay exactly 1 inch of clean concrete sand (uncompacted) as a screeded leveling bed directly beneath the pavers."
        ]
      },
      {
        "id": "second-worked-example",
        "title": "Worked Example: 12x16 Patio Using 6x9 Pavers",
        "paragraphs": [
          "To demonstrate a larger installation, consider a rectangular outdoor living area measuring 12 by 16 feet paved with 6x9-inch cobble units.",
          "First, calculate the total surface area by multiplying length by width. Then divide by the individual paver square footage and apply a 10% waste factor.",
          "Surface area: 12 ft × 16 ft = 192 sq ft. Paver face: 6 × 9 ÷ 144 = 0.375 sq ft. Net count: 192 ÷ 0.375 = 512 pavers. With 10% waste: 512 × 1.10 = 563.2, rounded up to 564 pavers. At $2.50 per paver, the material total is $1,410."
        ]
      },
      {
        "id": "ordering-decisions",
        "title": "Turn pieces into a complete materials budget",
        "paragraphs": [
          "The paver count is only part of the investment. Add separate line items for base gravel, bedding sand, polymeric jointing sand, edge restraint, and delivery fees.",
          "Before placing your order, confirm whether the manufacturer sells by the piece, layer, or full pallet, and verify return policies for unopened full bundles."
        ]
      },
      {
        "id": "section-4",
        "title": "Use the Online Calculator",
        "paragraphs": [
          "Enter your project length and width in feet, followed by paver dimensions in inches. Adjust the waste percentage and unit price to generate an immediate estimate.",
          "Always double-check your physical layout and supplier packaging before finalizing delivery schedules."
        ]
      }
    ],
    "mistakes": [
      "Using inches as though they were feet when calculating surface area.",
      "Forgetting to include extra units for curved or diagonal cut lines.",
      "Assuming crushed gravel and bedding sand are included in the paver count.",
      "Failing to account for full pallet ordering increments."
    ],
    "faqs": [
      {
        "question": "How many 12-inch pavers cover 100 square feet?",
        "answer": "If each paver covers exactly one square foot, 100 pieces cover the area before cuts. A 10% allowance brings the total to 110 pieces."
      },
      {
        "question": "How many 4-by-8-inch pavers cover a square foot?",
        "answer": "A standard 4-by-8-inch brick covers 32/144 square feet, requiring 4.5 pieces per square foot before waste."
      },
      {
        "question": "What waste percentage should I use for curves?",
        "answer": "Use 10% to 15% waste for complex curves, herringbone patterns, or diagonal borders to account for extra cutting."
      },
      {
        "question": "How deep should the gravel base be?",
        "answer": "For standard residential patios, excavate and compact 4 to 6 inches of crushed stone base beneath a 1-inch sand bedding layer."
      },
      {
        "question": "Does the paver count include jointing sand?",
        "answer": "No. Polymeric jointing sand must be calculated and purchased separately based on joint width and paver thickness."
      },
      {
        "question": "Should I round the area before calculating pieces?",
        "answer": "Keep exact decimal precision through your area calculation, and round only the final purchase quantity up."
      }
    ],
    "sources": [
      {
        "label": "Belgard patio planning resources",
        "href": "https://www.belgard.com/plan-design/planning-tools/"
      }
    ],
    "image": "/cornerspan-paver-calculator-hero.webp",
    "related": [
      "/blog/construction-material-takeoff-checklist",
      "/blog/tile-calculation-guide",
      "/blog/gravel-calculation-guide"
    ]
  },
  {
    "slug": "tile-calculation-guide",
    "title": "US Tile Calculation Guide: Common Sizes, Waste & Box Formulas",
    "description": "Learn how to calculate tile for floors and walls. Compare common US tile sizes (3x6 subway, 12x12, 12x24, 18x18, 24x24), waste allowances, box rounding, mortar, grout, and step-by-step worked examples.",
    "category": "Flooring",
    "tags": [
      "tile",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/tile",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-29",
    "intro": [
      "For accurate **tile calculation** across **100 square feet**, you need **110 tiles** when each 12x12 tile covers one square foot and you add **10% waste** for cuts. With ten tiles per box, that is 11 boxes.",
      "The number on the calculator and the number in your cart can differ. Tile comes in boxes, and one extra required tile can mean buying another full carton. Work out the **coverage** first; round the purchase quantity only after you've allowed for **cutting waste**.",
      "This comprehensive guide expands beyond the basic **100-sq-ft** calculation to cover US standard tile dimensions, common format comparisons, **waste allowance** factors for straight and diagonal layouts, box-rounding rules, mortar and grout estimation, and step-by-step examples for bathroom floors and kitchen backsplashes."
    ],
    "formula": "Tiles = round up [surface area ÷ tile area × allowance factor]; boxes = round up [tiles ÷ tiles per box]",
    "example": [
      [
        "Floor",
        "10 ft × 10 ft",
        "100 sq ft"
      ],
      [
        "Tile area",
        "12 × 12 ÷ 144",
        "1 sq ft"
      ],
      [
        "With 10% allowance",
        "100 × 1.10",
        "110 tiles"
      ],
      [
        "Boxes of 10",
        "110 ÷ 10",
        "11 boxes"
      ],
      [
        "At $20 per box",
        "11 × $20",
        "$220"
      ]
    ],
    "sections": [
      {
        "id": "size-comparison",
        "title": "Common US tile sizes: coverage and 100 sq ft reference table",
        "paragraphs": [
          "Choosing the right **tile format** changes both the visual scale of a room and the total number of units required. A standard **12x12 tile** covers exactly one square foot, making manual arithmetic straightforward. Larger formats like 12x24 or 24x24 cover more area per piece but require careful perimeter planning to minimize awkward cuts.",
          "The reference table below compares net coverage and tile counts for **100 square feet** across five common US tile formats, before applying cutting waste."
        ],
        "table": {
          "caption": "Net coverage per tile and tiles needed for 100 square feet across common US format sizes, before cutting allowance.",
          "headers": ["Tile Type & Format", "Nominal Size (in)", "Sq Ft per Tile", "Net Tiles per 100 Sq Ft", "Tiles with 10% Waste"],
          "rows": [
            ["Subway Tile", "3 × 6", "0.125", "800", "880"],
            ["Standard Square", "12 × 12", "1.00", "100", "110"],
            ["Large Rectangular", "12 × 24", "2.00", "50", "55"],
            ["Medium Square", "18 × 18", "2.25", "44.44", "49"],
            ["Large Format Square", "24 × 24", "4.00", "25", "28"]
          ]
        }
      },
      {
        "id": "waste-allowance",
        "title": "Waste allowance guidelines: straight lay, diagonal, and small rooms",
        "paragraphs": [
          "Cutting waste is an inevitable part of any tile installation. Selecting the correct waste factor prevents running out of material mid-project while avoiding excessive surplus cartons.",
          "For standard straight-lay patterns in rectangular rooms with minimal obstacles, a 10% waste allowance is standard. For diagonal installations, herringbone patterns, or chevron layouts, increase the allowance to 15% due to the higher volume of angled cuts along walls and perimeters. Small rooms such as bathrooms, powder rooms, or spaces with multiple columns, fixtures, and recesses typically require 15% to 20% waste because perimeter cuts consume a larger proportion of total material."
        ]
      },
      {
        "id": "worked-examples",
        "title": "Step-by-step worked examples: bathroom floor and kitchen backsplash",
        "paragraphs": [
          "Different project types require tailored measurement approaches. Below are step-by-step takeoffs for a bathroom floor and a kitchen backsplash.",
          "Bathroom floor example: Suppose a rectangular bathroom floor measures 5 ft × 8 ft, totaling 40 sq ft. Using 12x24 inch tiles (which cover 2 sq ft each), the net tile requirement is 40 ÷ 2 = 20 tiles. Because small bathrooms involve numerous cuts around toilets, vanities, and tubs, apply a 15% waste factor: 20 × 1.15 = 23 tiles. If boxes hold 8 tiles, divide 23 by 8 to get 2.875 boxes, and round up to 3 boxes (24 purchased tiles).",
          "Kitchen backsplash example: A kitchen backsplash runs 10 linear feet by 1.5 feet high, giving 15 gross square feet. Deducting a 3 sq ft window and outlet opening leaves 12 sq ft of net tileable area. Using 3x6 inch subway tiles (0.125 sq ft per tile), the net tile count is 12 ÷ 0.125 = 96 tiles. With a 10% cutting allowance, you need 96 × 1.10 = 105.6 tiles, rounding up to 106 required pieces. If boxed in quantities of 50 tiles (approx. 6.25 sq ft per box), order 3 boxes (150 total tiles) to ensure consistent dye lots and full carton coverage."
        ]
      },
      {
        "id": "mortar-grout-box-rounding",
        "title": "Mortar, thinset, grout, and box-rounding rules",
        "paragraphs": [
          "A complete tile budget requires more than just tiles. Mortar, grout, underlayment, and trim must be calculated separately from surface area.",
          "Thinset mortar: A standard 50 lb bag of modified thinset mortar covers approximately 40 to 50 sq ft when applied with a 1/4\" x 1/4\" square-notch trowel. Large-format tiles (12x24 or larger) require larger notches (such as 1/2\" x 1/2\") and back-buttering to ensure 80% to 95% mortar coverage, significantly increasing mortar consumption per square foot.",
          "Grout estimation: Grout quantity depends on tile dimensions, joint width, and joint depth. Smaller tiles with narrow joints (like 3x6 subway tiles with 1/16\" joints) have far more linear feet of grout lines per square foot than large-format tiles, resulting in higher grout usage.",
          "Box rounding: Always calculate your required pieces or square footage with waste included first, then divide by the carton's stated coverage or piece count and round up to the next full box. Never purchase fractional boxes or rely on loose tile counts if the supplier sells by the carton."
        ]
      },
      {
        "id": "using-calculator",
        "title": "Using the Tile Calculator",
        "paragraphs": [
          "Enter your room dimensions and unit, choose standard or custom tile dimensions, and input tiles per box, waste percentage, and box price at /calculators/tile. The calculator instantly determines net area, required tiles, whole boxes to purchase, and estimated material cost.",
          "If your supplier quotes coverage per carton rather than individual tiles, verify the calculated carton coverage against the product label. For mosaics, irregular shapes, or specialty trims, rely on the manufacturer’s sheet or pack coverage specifications."
        ]
      }
    ],
    "mistakes": [
      "Pricing the required tiles when only complete boxes can be purchased.",
      "Using a nominal tile name without reading carton coverage.",
      "Forgetting tiled returns, niches, or waste allowances in small rooms.",
      "Counting cutting waste or spare repair stock twice."
    ],
    "faqs": [
      {
        "question": "How many boxes cover 100 square feet?",
        "answer": "It depends on box coverage and tile size. With ten one-square-foot tiles per box and a 10% allowance, you need 11 boxes."
      },
      {
        "question": "Should waste be added before box rounding?",
        "answer": "Yes. Apply the chosen allowance percentage to the net tile requirement, round tiles up to the next whole piece, and then round up to full boxes."
      },
      {
        "question": "What waste factor should I use for diagonal or herringbone tile?",
        "answer": "Use 15% for diagonal layouts and 15% to 20% for herringbone or small complex rooms with high cutting ratios."
      },
      {
        "question": "Are grout and mortar included in the tile count?",
        "answer": "No. Thinset mortar and grout must be estimated separately based on trowel notch size, joint width, and total square footage."
      },
      {
        "question": "Can I use this guide for wall tiles and backsplashes?",
        "answer": "Yes. Measure the net wall area by subtracting doors and large openings, then apply the appropriate tile format and waste factor."
      },
      {
        "question": "Does tile cost include installation labor?",
        "answer": "No. The calculator and material estimates cover tile materials only; labor, waterproofing, backer board, and trim are budgeted separately."
      }
    ],
    "sources": [
      {
        "label": "Daltile floor tile installation and layout",
        "href": "https://www.daltile.com/how-to/how-to-install-tile/how-to-install-floor-tile"
      }
    ],
    "image": "/cornerspan-tile-calculator-hero.webp",
    "related": [
      "/blog/paver-calculation-guide",
      "/blog/area-calculation-guide"
    ]
  },
  {
    "slug": "paint-calculation-guide",
    "title": "How Much Paint for a 10x10 Room? Complete US Paint Calculation Guide",
    "description": "Calculate interior paint quantities for 10x10, 12x12, 12x15, and 15x20 rooms with US coverage tables (350-400 sq ft/gal for 1 & 2 coats), smooth vs textured wall rates, primer rules, door/window deductions, sheen guides, and a 14x16 living room worked example.",
    "category": "Painting",
    "tags": [
      "paint",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/paint",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-12-09",
    "intro": [
      "A standard **10x10 room** with **8-foot walls** requires a precise **paint calculation** yielding approximately **1.83 gallons** of paint for two coats at **350 sq ft per gallon**, before accounting for door and window deductions. Rounded up to US retail quarter-gallon purchase increments, you will need **2 gallons** for the walls.",
      "While a **10x10 room** describes floor dimensions, **wall area** is determined by perimeter (length plus width times two) multiplied by **ceiling height**. Ceiling, trim, baseboards, and primers are calculated separately because they use different surface areas, prep methods, and product formulations.",
      "This comprehensive US guide expands beyond the baseline **10x10 room** to provide multi-room reference tables across **8 ft** and **9 ft ceilings**, smooth versus textured drywall coverage rates, primer sealing rules, standard door and window deduction allowances, room-by-room sheen selections, and a detailed second worked example for a **14x16 living room** using the Paint Calculator."
    ],
    "formula": "Gallons = net painted wall area (sq ft) × coats ÷ coverage rate (sq ft per gallon per coat)",
    "example": [
      [
        "Room perimeter",
        "2 × (10 ft + 10 ft)",
        "40 linear ft"
      ],
      [
        "Gross wall area (8 ft ceiling)",
        "40 ft × 8 ft",
        "320 sq ft"
      ],
      [
        "Two coats application",
        "320 sq ft × 2 coats",
        "640 coat-sq-ft"
      ],
      [
        "Gallons required (at 350 sq ft/gal)",
        "640 ÷ 350",
        "1.83 gallons"
      ],
      [
        "Quarter-gallon purchase rounding",
        "Round 1.8286 up to next 0.25",
        "2.0 gallons"
      ],
      [
        "Estimated wall paint cost (at $45/gal)",
        "2.0 gallons × $45",
        "$90.00"
      ]
    ],
    "sections": [
      {
        "id": "room-sizes-table",
        "title": "US room sizes reference table for paint calculation: walls and gallon estimates (350–400 sq ft/gal)",
        "paragraphs": [
          "Room proportions and ceiling heights dictate total **wall surface area**. Real-world residential projects in the US commonly feature standard ceiling heights of **8 feet** or **9 feet**.",
          "The comprehensive reference table below compares gross wall areas and **estimated paint quantities** at standard US coverage rates (**350** and **400 square feet per gallon**) across frequent room sizes for both 1-coat and 2-coat applications before opening deductions."
        ],
        "table": {
          "caption": "Gross wall area and estimated paint quantities for common US room sizes and ceiling heights across standard coverage rates.",
          "headers": [
            "Room Size",
            "Ceiling Height",
            "Gross Wall Area",
            "1 Coat (350 sq ft/gal)",
            "2 Coats (350 sq ft/gal)",
            "1 Coat (400 sq ft/gal)",
            "2 Coats (400 sq ft/gal)"
          ],
          "rows": [
            ["10 × 10 ft", "8 ft", "320 sq ft", "0.91 gal", "1.83 gal", "0.80 gal", "1.60 gal"],
            ["10 × 10 ft", "9 ft", "360 sq ft", "1.03 gal", "2.06 gal", "0.90 gal", "1.80 gal"],
            ["12 × 12 ft", "8 ft", "384 sq ft", "1.10 gal", "2.19 gal", "0.96 gal", "1.92 gal"],
            ["12 × 12 ft", "9 ft", "432 sq ft", "1.23 gal", "2.47 gal", "1.08 gal", "2.16 gal"],
            ["12 × 15 ft", "8 ft", "432 sq ft", "1.23 gal", "2.47 gal", "1.08 gal", "2.16 gal"],
            ["12 × 15 ft", "9 ft", "486 sq ft", "1.39 gal", "2.78 gal", "1.22 gal", "2.43 gal"],
            ["15 × 20 ft", "8 ft", "560 sq ft", "1.60 gal", "3.20 gal", "1.40 gal", "2.80 gal"],
            ["15 × 20 ft", "9 ft", "630 sq ft", "1.80 gal", "3.60 gal", "1.58 gal", "3.15 gal"]
          ]
        }
      },
      {
        "id": "surface-coverage",
        "title": "Surface coverage guidelines in paint calculation: smooth vs. textured walls, primer, and opening deductions",
        "paragraphs": [
          "Paint **absorption and spread rates** vary significantly based on **substrate texture**, porosity, surface prep, and unpainted architectural openings.",
          "Smooth Drywall vs. Textured Surfaces: Standard primed or smooth drywall typically achieves **350 to 400 square feet per gallon** per coat with high-quality interior latex paint. In contrast, heavy wall textures, knockdown, popcorn ceilings, unprimed masonry, or rough plaster absorb substantially more paint, reducing coverage to **250 to 300 square feet per gallon** per coat.",
          "Primer Rules and Porosity: Primer is engineered to seal porous patches, lock in stains, and provide a **uniform bonding surface** rather than deliver final color coverage. While standard primers cover **300 to 400 square feet per gallon**, newly installed bare drywall or repaired plaster requires a dedicated **PVA sealer** or stain-blocking primer coat calculated separately.",
          "Door and Window Deduction Rules: Subtracting unpainted openings prevents purchasing **surplus paint**. Standard interior door openings account for approximately **20 square feet** (e.g., 3 ft × 7 ft), while standard windows account for approximately **15 square feet** (e.g., 3 ft × 5 ft). For rooms featuring oversized sliding glass doors, picture windows, or double French doors, measure actual frame dimensions rather than applying default allowances."
        ]
      },
      {
        "id": "finish-sheen-guide",
        "title": "Quick finish and sheen guide by room type",
        "paragraphs": [
          "Choosing the appropriate **paint sheen** balances aesthetic appearance with cleanability, light reflection, and **durability** across different interior environments.",
          "Flat / Matte: Provides maximum light diffusion and effectively hides **minor wall imperfections**. Ideal for low-traffic ceilings and adult bedrooms where scrubbing is infrequent.",
          "Eggshell / Low-Sheen: Features a velvety luster with **minimal light reflection**. The most popular choice for living rooms, dining rooms, and hallways because it cleans more easily than flat paint while masking surface textures.",
          "Satin: Offers a smooth, durable finish with a **gentle sheen**. Recommended for children's bedrooms, family rooms, home offices, and rental properties where walls require occasional washing.",
          "Semi-Gloss / Gloss: Highly **moisture-resistant** and durable with a noticeable sheen. Essential for kitchens, bathrooms, laundry rooms, trim, baseboards, doors, and cabinetry where frequent cleaning and high humidity demand a tough protective barrier."
        ]
      },
      {
        "id": "second-example",
        "title": "Second worked example: 14x16 living room with 9-foot ceilings and openings",
        "paragraphs": [
          "Larger living spaces require careful calculation of perimeter, wall height, and **structural openings**. Consider a **14 ft × 16 ft living room** with **9-foot ceilings**.",
          "Perimeter Calculation: **2 × (14 ft + 16 ft) = 60 linear feet**. Gross wall area: **60 ft × 9 ft = 540 square feet**.",
          "Opening Deductions: The room features **1 interior doorway** (~21 sq ft) and **2 standard windows** (~15 sq ft each = 30 sq ft), totaling **51 square feet** of unpainted openings. Net painted wall area: **540 sq ft - 51 sq ft = 489 square feet**.",
          "Coat and Gallon Calculation: Applying two coats requires **489 sq ft × 2 coats = 978 coat-square-feet**. At a standard coverage rate of **350 square feet per gallon**, **978 ÷ 350 = 2.79 gallons**. Rounded up to the next quarter gallon in US retail packaging increments, purchase **3.0 gallons** of wall paint."
        ]
      },
      {
        "id": "ceiling-estimate",
        "title": "Estimate a ceiling separately",
        "paragraphs": [
          "Ceilings are **calculated independently** using floor length times width (e.g., a **10x10 room** has a **100 sq ft ceiling**). Two coats at **350 sq ft per gallon** require about **0.57 gallon** before rounding; ceiling height is not factored into flat ceiling area calculations.",
          "The Paint Calculator rounds US purchases to **quarter-gallon increments**. This ceiling example rounds up to **0.75 gallon**. Note that this is a mathematical quantity estimate, not a guarantee that the product is packaged in fractional containers or that quarts cost one-quarter of a gallon price."
        ]
      },
      {
        "id": "budget-and-ordering",
        "title": "Building a realistic paint budget and ordering rules",
        "paragraphs": [
          "At an illustrative retail price of **$45 per gallon**, the 3-gallon wall requirement for the **14x16 living room** totals **$135.00 before tax**. Always verify local store pricing and packaging availability (gallons, quarts, or 5-gallon pails).",
          "Labor estimates apply to **net painted surface area** rather than total coat-square-feet. Factor in primer, **painter's tape**, roller covers, drop cloths, wall repair compound, and local sales tax separately before starting your project."
        ]
      },
      {
        "id": "using-calculator",
        "title": "Using the Paint Calculator",
        "paragraphs": [
          "Enter your exact **room dimensions**, ceiling height, door and window counts, number of coats, and **product coverage rate**. The calculator instantly computes **net wall area**, ceiling area, required gallons, purchase rounding, and **estimated material cost**.",
          "Always review manufacturer **technical data sheets** for specific spread rates, dry times, and **recoat windows** before beginning your painting project."
        ]
      }
    ],
    "mistakes": [
      "Using floor area instead of wall perimeter and height for wall paint calculations.",
      "Multiplying by the number of coats twice in manual formulas.",
      "Assuming primer and finish paint share the exact same coverage and absorption rates.",
      "Forgetting to deduct large doors, windows, and cased openings in larger rooms.",
      "Failing to account for retail container rounding (gallons vs. quarts)."
    ],
    "faqs": [
      {
        "question": "Does a 10-by-10 room need exactly one gallon of paint?",
        "answer": "Not automatically. The walls in a 10x10 room with 8-foot ceilings require approximately 1.83 gallons for two coats at 350 sq ft/gal before opening deductions and container rounding."
      },
      {
        "question": "How do door and window deductions affect paint quantities?",
        "answer": "Deducting standard doors (~20 sq ft) and windows (~15 sq ft) prevents buying unnecessary surplus paint in rooms with numerous openings."
      },
      {
        "question": "What is the standard coverage rate for interior latex paint?",
        "answer": "Smooth, primed drywall typically yields 350 to 400 square feet per gallon per coat, while textured or porous surfaces yield 250 to 300 square feet."
      },
      {
        "question": "What sheen should I select for living rooms and bedrooms?",
        "answer": "Eggshell or satin is ideal for living rooms and bedrooms, providing an optimal balance of washability, durability, and low light glare."
      },
      {
        "question": "Should primer be calculated together with finish paint?",
        "answer": "No. Calculate primer separately because its coverage rate, tinting requirements, and sealing purpose differ from finish topcoats."
      },
      {
        "question": "How does the Paint Calculator handle purchase rounding?",
        "answer": "The Paint Calculator rounds up to the next quarter-gallon increment to match standard US retail container availability."
      }
    ],
    "sources": [
      {
        "label": "Sherwin-Williams paint calculator guidance",
        "href": "https://www.sherwin-williams.com/homeowners/color/color-tools/paint-calculator"
      },
      {
        "label": "Benjamin Moore interior paint coverage standards",
        "href": "https://www.benjaminmoore.com"
      }
    ],
    "image": "/paint-calculator.webp",
    "related": [
      "/blog/tile-calculation-guide",
      "/blog/area-calculation-guide"
    ]
  },
  {
    "slug": "asphalt-calculation-guide",
    "title": "US Asphalt Calculation Guide: Tons, Square Footage & Compacted Depth",
    "description": "Calculate asphalt tons for driveways by square footage, compacted depth, and material density. Includes US tonnage reference tables, waste allowance, and worked examples.",
    "category": "Paving",
    "tags": [
      "asphalt",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/asphalt",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-29",
    "intro": [
      "Performing an accurate asphalt calculation ensures you order the correct tonnage of hot mix for your driveway or parking pad without running short or over-ordering. For instance, a 20x50 driveway at 3 inches compacted thickness requires 18.125 US tons at a standard density of 145 pounds per cubic foot.",
      "An asphalt quote is much easier to evaluate when area, finished thickness, and tons are broken down separately. This transparency lets you verify that competing paving contractors are pricing the exact same material volume before comparing their total bids.",
      "This is a material quantity estimate rather than a structural pavement design. Subgrade conditions, expected traffic loads, drainage requirements, and local geotechnical specifications dictate the final engineering design."
    ],
    "formula": "US tons = length (ft) × width (ft) × thickness (in) ÷ 12 × density (lb/cu ft) ÷ 2,000",
    "example": [
      [
        "Driveway area",
        "20 ft × 50 ft",
        "1,000 sq ft"
      ],
      [
        "Compacted volume",
        "1,000 × 3/12",
        "250 cu ft"
      ],
      [
        "At assumed 145 lb/cu ft",
        "250 × 145 ÷ 2,000",
        "18.125 US tons"
      ],
      [
        "Example 5% allowance",
        "18.125 × 1.05",
        "19.03125 US tons"
      ],
      [
        "At illustrative $100/ton",
        "19.03125 × $100",
        "$1,903.13"
      ]
    ],
    "sections": [
      {
        "id": "asphalt-calculation-reference",
        "title": "Asphalt Calculation Reference Table for Common US Driveways",
        "paragraphs": [
          "Different driveway dimensions and compacted depths produce wide variations in required tonnage. Using standard asphalt density of 145 pounds per cubic foot, the reference table below outlines net material requirements before waste."
        ],
        "table": {
          "caption": "US asphalt tonnage requirements across standard driveway sizes and compacted depths (at 145 lb/cu ft density, before waste).",
          "headers": ["Driveway Size (ft)", "Area (sq ft)", "2-Inch Depth", "3-Inch Depth", "4-Inch Depth"],
          "rows": [
            ["10 × 20", "200", "3.63 tons", "5.44 tons", "7.25 tons"],
            ["12 × 40", "480", "8.70 tons", "13.05 tons", "17.40 tons"],
            ["20 × 50", "1,000", "12.08 tons", "18.13 tons", "24.17 tons"],
            ["24 × 50", "1,200", "14.50 tons", "21.75 tons", "29.00 tons"]
          ]
        }
      },
      {
        "id": "thickness-and-waste",
        "title": "Executing Your Asphalt Calculation: Thickness and Waste",
        "paragraphs": [
          "Selecting the correct compacted thickness and accounting for handling waste ensures smooth project execution. Keep these US construction standards in mind:"
        ],
        "bullets": [
          "Walkways & light paths: 2 inches of compacted hot mix asphalt over a stable aggregate subbase.",
          "Standard residential driveways: 2.5 to 3 inches of compacted asphalt for passenger vehicles and light trucks.",
          "Heavy-duty driveways & RV pads: 4 inches or more of compacted asphalt placed in multiple lifts for heavy vehicle loads.",
          "Compaction and waste allowance: Add 5% to 10% extra material to account for irregular subgrades, edge spills, and compaction loss."
        ]
      },
      {
        "id": "second-worked-example",
        "title": "Worked Example: 12x40 Foot Driveway at 3 Inches",
        "paragraphs": [
          "To illustrate a medium residential project, consider a 12 by 40 foot driveway paved at a 3-inch compacted depth.",
          "First, compute the total surface area: 12 ft × 40 ft = 480 sq ft. Next, determine the compacted volume: 480 × 3 ÷ 12 = 120 cu ft. Multiplying by the 145 lb/cu ft density and dividing by 2,000 yields 8.7 US tons. Adding a 5% waste allowance results in 9.135 US tons. At an illustrative material rate of $100 per ton, the material subtotal is $913.50."
        ]
      },
      {
        "id": "ordering-and-quotes",
        "title": "Comparing Quotes and Managing Plant Deliveries",
        "paragraphs": [
          "When reviewing contractor bids, verify whether pricing includes base grading, compaction equipment, tack coat, and delivery minimums or if those items are billed separately.",
          "Ensure suppliers quote in US short tons (2,000 lbs) rather than metric tonnes (2,204.6 lbs) to avoid a 10% quantity discrepancy when trucks arrive at the jobsite."
        ]
      },
      {
        "id": "section-4",
        "title": "Using the Asphalt Calculator",
        "paragraphs": [
          "Enter your measured length and width in feet, select the required compacted thickness in inches, and input the supplier's verified mix density. Adjust the waste percentage and unit price to finalize your material budget.",
          "Always confirm final delivery slips against your ordered tonnage before trucks leave the plant."
        ]
      }
    ],
    "mistakes": [
      "Using uncompacted loose thickness instead of specified finished depth.",
      "Confusing US short tons with metric tonnes during supplier comparisons.",
      "Forgetting to include a 5% to 10% waste allowance for irregular edges.",
      "Assuming material-only pricing covers subgrade excavation, grading, and paving labor."
    ],
    "faqs": [
      {
        "question": "How many tons of asphalt cover a 20x50 driveway?",
        "answer": "At 3 inches compacted thickness and 145 lb/cu ft density, a 20x50 driveway (1,000 sq ft) requires 18.125 US tons before a waste allowance."
      },
      {
        "question": "What asphalt thickness is recommended for residential driveways?",
        "answer": "Standard residential driveways typically require 2.5 to 3 inches of compacted asphalt over a properly prepared crushed aggregate base."
      },
      {
        "question": "Why does asphalt calculation require density?",
        "answer": "Density links surface area and thickness (volume) to material weight in tons. Standard hot mix asphalt is commonly estimated at 145 pounds per cubic foot."
      },
      {
        "question": "Should I add waste allowance to my asphalt order?",
        "answer": "Yes. Adding 5% to 10% accounts for subgrade depressions, plant measurement tolerances, and minor edge waste."
      },
      {
        "question": "What is the difference between US tons and metric tonnes?",
        "answer": "A US short ton equals 2,000 pounds, whereas a metric tonne equals 1,000 kilograms (about 2,204.6 pounds)."
      },
      {
        "question": "Does the calculator include delivery and installation labor?",
        "answer": "No. The calculator estimates raw material quantity and material cost only; trucking, grading, and paving labor are quoted separately."
      }
    ],
    "sources": [
      {
        "label": "Asphalt Paving Handbook: compaction principles",
        "href": "https://handbook.asphaltpavement.org/section/8-4-factors-affecting-compaction/"
      },
      {
        "label": "Vulcan Materials construction product calculators",
        "href": "https://www.vulcanmaterials.com/construction-materials/product-calculators"
      }
    ],
    "image": "/cornerspan-asphalt-calculator-hero.webp",
    "related": [
      "/blog/gravel-calculation-guide",
      "/blog/area-calculation-guide",
      "/blog/paver-calculation-guide"
    ]
  },
  {
    "slug": "gravel-calculation-guide",
    "title": "How Much Gravel for a 10x20 Area? Yards & Tons",
    "description": "Estimate gravel for a 10x20 area at 3 or 4 inches deep. Convert cubic yards to US tons with a stated density, add an allowance and check delivery units.",
    "category": "Landscaping",
    "tags": [
      "gravel",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/gravel",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-26",
    "intro": [
      "A 10x20 area at 3 inches deep needs about 1.85 cubic yards of gravel before an allowance. With 10% extra, that is about 2.04 cubic yards or 2.85 US tons at an assumed 1.4 tons per cubic yard.",
      "A gravel yard may quote tons while your measurements give cubic yards. That's where estimates often go wrong. Keep both numbers in your notes and ask the supplier which density they use for the specific material you're buying.",
      "The same cubic yard can weigh different amounts depending on aggregate type, grading and moisture. The 1.4 US tons per cubic yard used below is an assumption for a worked example, not a universal gravel density."
    ],
    "formula": "Cubic yards = length (ft) × width (ft) × depth (in) ÷ 324; US tons = cubic yards × density (US tons/cu yd)",
    "example": [
      [
        "Path area",
        "10 ft × 20 ft",
        "200 sq ft"
      ],
      [
        "Volume at 3 inches",
        "200 × 3 ÷ 324",
        "1.85185 cu yd"
      ],
      [
        "Example 10% allowance",
        "1.85185 × 1.10",
        "2.03704 cu yd"
      ],
      [
        "At assumed 1.4 tons/cu yd",
        "2.03704 × 1.4",
        "2.85185 US tons"
      ],
      [
        "At illustrative $50/ton",
        "2.85185 × $50",
        "$142.59"
      ]
    ],
    "sections": [
      {
        "id": "size-comparison",
        "title": "Gravel at 3 inches versus 4 inches deep",
        "paragraphs": [
          "At 4 inches, the same 200 square feet needs about 2.47 cubic yards before extra material. A 10% allowance gives about 2.72 cubic yards; at 1.4 US tons per cubic yard, that is about 3.80 tons. Use the supplier’s density for the selected aggregate. An allowance is not a measured compaction conversion."
        ]
      },
      {
        "id": "section-1",
        "title": "Measure depth as carefully as length and width",
        "paragraphs": [
          "For a rectangular path, multiply length and width to find area. Divide the planned depth in inches by 12 to get feet, multiply by area, then divide cubic feet by 27. The combined divisor is 324 when depth remains in inches.",
          "For curves, split the footprint into short rectangles or use the Area Calculator for geometric sections. Where depth varies, estimate separate zones. A single shallow measurement can underestimate the material needed to fill low spots."
        ]
      },
      {
        "id": "section-2",
        "title": "Ask the supplier about density and compaction",
        "paragraphs": [
          "Use the product name and grading on the quote rather than a generic label such as gravel. Confirm whether the supplier’s conversion refers to loose delivered material or the compacted layer you need. Vulcan’s quantity guidance recommends reviewing estimates with a local sales representative.",
          "Do not apply an arbitrary compaction percentage to every aggregate. If the project specifies a compacted layer, obtain an appropriate loose-to-compacted allowance from the contractor or supplier and keep it separate from any other waste allowance."
        ]
      },
      {
        "id": "section-3",
        "title": "Convert the estimate into an order",
        "paragraphs": [
          "For the example, the adjusted estimate is about 2.04 cubic yards or 2.85 US tons at the stated density. These rounded display values are useful for discussion, but the supplier may sell in different increments or invoice measured delivered weight.",
          "At the illustrative $50 per US ton, the unrounded material estimate is $142.59. Delivery, minimum loads, access limitations and tax can change the total substantially. Do not infer that a household vehicle can carry the order from volume alone; compare weight with its rated capacity."
        ]
      },
      {
        "id": "ordering-decisions",
        "title": "Compare a quote by the yard with a quote by the ton",
        "paragraphs": [
          "Using the example's 2.03704 cubic yards and assumed density of 1.4 US tons per cubic yard, imagine one supplier quotes $60 per cubic yard and another quotes $50 per ton. The first material subtotal is about $122.22; the second is about $142.59. These illustrative prices only become comparable if both quotes describe the same material and delivery basis.",
          "A different density changes the tonnage without changing the space you need to fill. At an assumed 1.6 tons per cubic yard, the same volume is about 3.26 tons rather than 2.85. Ask for the product-specific conversion instead of choosing a density that makes the order look cheaper.",
          "Write down the stone type, grading, intended finished depth and whether the supplier's quantity is loose or compacted. A general 10% allowance does not prove how much the material will compact. For a specified base layer, ask how the ordered loose quantity should relate to the finished volume."
        ]
      },
      {
        "id": "section-4",
        "title": "Enter the example in the Gravel Calculator",
        "paragraphs": [
          "Enter a 10 × 20 ft area, 3-inch depth, 10% waste and density of 1.4 US tons per cubic yard. Choose USD and a price of $50 per US ton. Review both the volume and weight results.",
          "If buying bags, use the volume or weight printed on those bags and round the bag count up. A bag’s weight cannot be treated as its cubic-foot coverage without a justified density conversion."
        ]
      }
    ],
    "mistakes": [
      "Using cubic feet as cubic yards.",
      "Assuming every gravel product has the same density.",
      "Adding compaction twice.",
      "Comparing a price per cubic yard with a price per ton without conversion."
    ],
    "faqs": [
      {
        "question": "How much gravel covers 200 square feet at 3 inches?",
        "answer": "The geometric volume is about 1.85 cubic yards before any allowance."
      },
      {
        "question": "How many tons are in one yard of gravel?",
        "answer": "There is no universal value. Multiply one cubic yard by the supplier’s density in US tons per cubic yard."
      },
      {
        "question": "Why does the calculator ask for density?",
        "answer": "Volume alone cannot determine weight. Density links cubic yards to US tons."
      },
      {
        "question": "Should I add 10% extra?",
        "answer": "Use a project-specific allowance. Ten percent is only the assumption in this example."
      },
      {
        "question": "Can I use the formula for a circular area?",
        "answer": "Yes. Calculate the circle’s area first, then multiply by depth and convert the volume."
      },
      {
        "question": "Is delivery included in the price result?",
        "answer": "No. The price-per-ton calculation estimates the material charge only."
      }
    ],
    "sources": [
      {
        "label": "Vulcan Materials aggregate and asphalt quantity tools",
        "href": "https://www.vulcanmaterials.com/construction-materials/product-calculators"
      }
    ],
    "image": "/cornerspan-gravel-calculator-hero.webp",
    "related": [
      "/blog/how-to-calculate-construction-project-cost",
      "/blog/paver-calculation-guide",
      "/blog/asphalt-calculation-guide"
    ]
  },
  {
    "slug": "topsoil-calculation-guide",
    "title": "US Topsoil Calculation Guide: Cubic Yards, Depth & Bag Counts",
    "description": "Learn how to perform an accurate topsoil calculation for cubic yards, depth, and bag counts (0.75 cu ft and 1 cu ft bags). Includes US coverage reference tables, settling allowances, and worked examples.",
    "category": "Landscaping",
    "tags": [
      "topsoil",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/topsoil",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-28",
    "intro": [
      "A reliable topsoil calculation determines exactly how many cubic yards or bags you need for lawns, gardens, and leveling projects. For example, covering 200 square feet with 3 inches of topsoil requires 50 cubic feet, or about 2.04 cubic yards after a 10% settling allowance.",
      "When planning your project, choosing between bulk cubic yards and bagged products depends on volume and site access. Bags are convenient for smaller spaces, while bulk deliveries offer cost efficiency for large yard renovations.",
      "Depth requirements vary widely by application—from light lawn topdressing to deep raised beds. Factoring in correct soil depth and a settling allowance prevents material shortages before installation begins."
    ],
    "formula": "Cubic feet = area (sq ft) × depth (in) ÷ 12; cubic yards = cubic feet ÷ 27; 0.75 cu ft bags = cubic feet ÷ 0.75",
    "example": [
      [
        "Garden area",
        "10 ft × 20 ft",
        "200 sq ft"
      ],
      [
        "Added depth",
        "200 × 3/12",
        "50 cu ft"
      ],
      [
        "10% settling allowance",
        "50 × 1.10",
        "55 cu ft"
      ],
      [
        "Bulk quantity",
        "55 ÷ 27",
        "2.037 cu yd"
      ],
      [
        "0.75-cu-ft bags",
        "Round up 55 ÷ 0.75",
        "74 bags"
      ],
      [
        "1.0-cu-ft bags",
        "Round up 55 ÷ 1.0",
        "55 bags"
      ]
    ],
    "sections": [
      {
        "id": "coverage-table-section",
        "title": "Topsoil Calculation Reference Table for Common US Areas and Depths",
        "paragraphs": [
          "Estimating material requirements correctly prevents project delays and ensures adequate coverage for landscaping and gardening projects. The reference table below outlines material volumes across standard US square footage and depth combinations, including a 10% settling allowance.",
          "Depth requirements vary depending on your specific project type:",
          "• Lawn topdressing: Apply 0.5 to 1 inch to smooth uneven turf and revitalize grass.",
          "• New sod or seed installation: Provide 4 to 6 inches of quality topsoil for deep root establishment.",
          "• Raised garden beds: Fill 8 to 12 inches deep to support vegetable and flower growth.",
          "• Settling allowance: Add a 10% allowance to account for natural compaction and watering."
        ],
        "table": {
          "caption": "Topsoil volume and 0.75 cu ft bag requirements for 100, 200, 500, and 1,000 sq ft at 2, 4, and 6-inch depths (includes 10% settling allowance).",
          "headers": [
            "Area (sq ft)",
            "Depth (in)",
            "Cubic Feet (Net)",
            "Cubic Yards (+10%)",
            "0.75 Cu Ft Bags (+10%)"
          ],
          "rows": [
            ["100", "2\"", "16.67", "0.68 yd³", "25 bags"],
            ["100", "4\"", "33.33", "1.36 yd³", "49 bags"],
            ["100", "6\"", "50.00", "2.04 yd³", "74 bags"],
            ["200", "2\"", "33.33", "1.36 yd³", "49 bags"],
            ["200", "4\"", "66.67", "2.72 yd³", "98 bags"],
            ["200", "6\"", "100.00", "4.07 yd³", "147 bags"],
            ["500", "2\"", "83.33", "3.40 yd³", "123 bags"],
            ["500", "4\"", "166.67", "6.79 yd³", "245 bags"],
            ["500", "6\"", "250.00", "10.19 yd³", "367 bags"],
            ["1,000", "2\"", "166.67", "6.79 yd³", "245 bags"],
            ["1,000", "4\"", "333.33", "13.58 yd³", "490 bags"],
            ["1,000", "6\"", "500.00", "20.37 yd³", "734 bags"]
          ]
        }
      },
      {
        "id": "raised-bed-example",
        "title": "Topsoil Calculation for a 4x8 Raised Garden Bed",
        "paragraphs": [
          "Raised garden beds require precise volume planning because planting depth directly influences plant health and moisture retention. Consider a standard rectangular raised bed measuring 4 feet wide by 8 feet long filled to a depth of 10 inches.",
          "First, calculate the interior surface area: 4 feet multiplied by 8 feet equals 32 square feet. Next, convert the 10-inch depth into feet by dividing by 12, yielding approximately 0.833 feet.",
          "Multiply area by depth: 32 sq ft × 10 inches ÷ 12 = 26.67 cubic feet. Applying a 10% settling allowance brings the total required volume to 29.33 cubic feet.",
          "Converting to bulk volume gives approximately 1.09 cubic yards (29.33 ÷ 27). For bagged soil, dividing by 0.75 cubic feet per bag and rounding up results in 40 bags, or 30 bags if using larger 1.0 cubic foot bags."
        ]
      },
      {
        "id": "bulk-vs-bags",
        "title": "Comparing Bulk Yards and Bagged Products",
        "paragraphs": [
          "Choosing between bulk delivery and bagged topsoil depends on project scale, site access, and handling preferences. Bulk soil is typically delivered in dump trucks by the cubic yard, offering lower material costs for large projects exceeding 2 or 3 cubic yards.",
          "Bagged topsoil—available in 0.75 and 1.0 cubic foot formats—offers clean handling and easy transport for smaller garden beds or restricted access yards. Always verify bag dimensions and weight before ordering."
        ]
      },
      {
        "id": "installation-tips",
        "title": "Preparation and Soil Quality",
        "paragraphs": [
          "Before spreading topsoil, clear existing debris, weeds, and compacted subgrade layers to promote healthy root penetration and proper water drainage.",
          "Topsoil, compost, and potting mixes serve different functions. Select a balanced loamy topsoil enriched with organic matter suited for your local climate and planting goals."
        ]
      }
    ],
    "mistakes": [
      "Using total soil depth instead of added depth.",
      "Treating a bag’s pounds as cubic feet.",
      "Forgetting inside bed dimensions.",
      "Assuming topsoil and compost are the same product."
    ],
    "faqs": [
      {
        "question": "How much soil covers 200 square feet at 3 inches?",
        "answer": "It takes 50 cubic feet, or about 1.85 cubic yards, before any allowance."
      },
      {
        "question": "How many 0.75-cu-ft bags equal a cubic yard?",
        "answer": "Twenty-seven divided by 0.75 equals 36 bags."
      },
      {
        "question": "Is a cubic yard always the same weight?",
        "answer": "No. Moisture and composition change soil weight; use the supplier’s density when estimating tons."
      },
      {
        "question": "Should I add extra for settling?",
        "answer": "Yes. A 10% settling allowance helps account for natural compaction after watering."
      },
      {
        "question": "Can I use this for raised beds?",
        "answer": "Yes, for volume. Use inside dimensions and choose a suitable growing medium separately."
      },
      {
        "question": "Does the calculator include delivery pricing?",
        "answer": "No. Obtain material and delivery quotes from the supplier."
      }
    ],
    "sources": [
      {
        "label": "Oregon State Extension: raised bed gardening",
        "href": "https://extension.oregonstate.edu/catalog/fs-270-raised-bed-gardening"
      }
    ],
    "image": "/cornerspan-topsoil-calculator-hero-optimized.webp",
    "related": [
      "/blog/sod-turf-calculation-guide",
      "/blog/gravel-calculation-guide"
    ]
  },
  {
    "slug": "fence-calculation-guide",
    "title": "US Fence Calculation Guide: Posts, Rails, Pickets & Concrete Bags",
    "description": "Master US fence calculation methods for posts, rails, 5.5-inch dog-ear pickets, and concrete bags. See 8-foot spacing reference tables, gate adjustments, and worked examples.",
    "category": "Fencing",
    "tags": [
      "fence",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/fence",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-29",
    "intro": [
      "Performing an accurate fence calculation ensures you purchase the correct quantities of wood posts, rails, 5.5-inch dog-ear pickets, and 50-lb concrete bags before constructing your yard enclosure.",
      "A fence is more than just a continuous line of lumber. Corner posts, terminal ends, and gate openings require specific structural allowances that simple linear division misses.",
      "This comprehensive guide covers US fence calculation standards, post spacing comparisons, hole depth guidelines, material reference tables for standard runs, and two complete worked examples including a 160-foot privacy fence with a walk gate."
    ],
    "formula": "For straight open runs: sections = round up [run length ÷ post spacing]; posts = sections + 1",
    "example": [
      [
        "Run",
        "100 ft, no gates",
        "100 ft"
      ],
      [
        "Sections",
        "Round up 100 ÷ 8",
        "13 sections"
      ],
      [
        "Posts",
        "13 + 1",
        "14 posts"
      ],
      [
        "Rails (3 per section)",
        "13 × 3",
        "39 rails"
      ],
      [
        "Picket module",
        "5.5 in board + 0.5 in gap",
        "6 in"
      ],
      [
        "Base pickets",
        "1,200 in ÷ 6 in",
        "200 pickets"
      ],
      [
        "With 10% allowance",
        "200 × 1.10",
        "220 pickets"
      ],
      [
        "Concrete bags (2/post)",
        "14 posts × 2",
        "28 bags (50-lb)"
      ]
    ],
    "sections": [
      {
        "id": "reference-table",
        "title": "US Fence Calculation Reference Table for Standard Runs",
        "paragraphs": [
          "Material totals vary directly with total linear footage and maximum post spacing. Estimating posts, rails, pickets, and concrete together prevents multiple supplier trips.",
          "The reference table below outlines material quantities for 50, 100, 150, and 200 linear feet at 8-foot post spacing using 3 rails and 5.5-inch dog-ear pickets."
        ],
        "table": {
          "caption": "US fence material estimates for standard runs at 8-foot post spacing, 3 rails per section, and 5.5-inch dog-ear pickets.",
          "headers": ["Fence Run (ft)", "Sections", "Posts", "Rails (3/sec)", "5.5\" Pickets (Net / +10%)", "50-lb Concrete Bags (2/post)"],
          "rows": [
            ["50 ft", "7", "8", "21", "100 / 110", "16 bags"],
            ["100 ft", "13", "14", "39", "200 / 220", "28 bags"],
            ["150 ft", "19", "20", "57", "300 / 330", "40 bags"],
            ["200 ft", "25", "26", "75", "400 / 440", "52 bags"]
          ]
        }
      },
      {
        "id": "post-spacing-and-depth",
        "title": "Post Spacing, Hole Depth, and Layout Adjustments",
        "paragraphs": [
          "Understanding structural parameters ensures your fence remains plumb and secure against wind loads and seasonal ground movement.",
          "Consider these key installation guidelines:"
        ],
        "bullets": [
          "Post spacing: Comparing 6-foot and 8-foot maximum spacing changes section counts and post quantities. Wider spacing reduces lumber costs, while tighter spacing increases structural rigidity.",
          "Post hole depth: Dig post holes to a depth equal to one-third of the above-ground fence height plus local frost line depth to prevent frost heaving.",
          "Gate and corner adjustments: Every gate opening requires two dedicated gate posts separate from standard line posts. Corners may share posts in closed loops or require independent terminal posts depending on the framing system."
        ]
      },
      {
        "id": "second-worked-example",
        "title": "Advanced Fence Calculation for a 160-Foot Privacy Fence",
        "paragraphs": [
          "To illustrate a multi-component layout, consider a 160-foot backyard privacy fence featuring one 4-foot walk gate.",
          "First, subtract the gate width from the total run to find net fence length: 160 ft - 4 ft = 156 ft.",
          "Next, determine sections at 8-foot maximum spacing: round up 156 ÷ 8 = 20 sections.",
          "Calculate base fence posts: 20 sections + 1 = 21 posts. Add 2 dedicated posts for the 4-foot walk gate, bringing total posts to 23.",
          "Determine rails (3 rails per section): 20 sections × 3 = 60 rails. For pickets (5.5-inch board with 0.5-inch gap): (156 ft × 12 in) ÷ 6 in = 312 pickets, or 344 pickets with a 10% waste allowance. Finally, calculate concrete bags at 2 bags per post: 23 posts × 2 = 46 bags of 50-lb concrete mix."
        ]
      },
      {
        "id": "ordering-and-shopping",
        "title": "Building Your Complete Shopping List",
        "paragraphs": [
          "Translating raw counts into an order list requires accounting for hardware, hinges, latches, fasteners, and delivery or contractor markups.",
          "Inspect all local zoning regulations, HOA bylaws, and utility marking requirements before purchasing materials or breaking ground."
        ]
      }
    ],
    "mistakes": [
      "Using the open-run post formula for a closed loop or complex property boundary.",
      "Subtracting gate width without adding dedicated gate posts.",
      "Forgetting to account for picket gaps and cutting waste.",
      "Assuming concrete bag estimates replace manufacturer installation instructions."
    ],
    "faqs": [
      {
        "question": "How many posts are needed for 100 feet?",
        "answer": "For one straight open run with maximum 8-foot spacing and no gates, the example needs thirteen sections and fourteen posts."
      },
      {
        "question": "How many concrete bags are needed per post?",
        "answer": "Standard 4-to-6-inch diameter holes typically require two 50-lb bags per post, depending on hole depth and diameter."
      },
      {
        "question": "Does a corner need two posts?",
        "answer": "Not necessarily. The layout and fence system determine whether corner posts are shared or independent."
      },
      {
        "question": "How do I count pickets?",
        "answer": "Use actual board width plus the intended gap as the repeating module, then allow for end layout and waste."
      },
      {
        "question": "Are gate posts included automatically?",
        "answer": "Only when gate inputs and layout assumptions represent your specific design. Check gate supports separately."
      },
      {
        "question": "How deep should fence post holes be?",
        "answer": "Dig holes one-third of the above-ground height plus local frost line depth for structural stability."
      }
    ],
    "sources": [
      {
        "label": "QUIKRETE post-setting instructions",
        "href": "https://www.quikrete.com/athome/settingposts.asp"
      }
    ],
    "image": "/cornerspan-fence-calculator-hero.webp",
    "related": [
      "/blog/brick-calculation-guide",
      "/blog/area-calculation-guide"
    ]
  },
  {
    "slug": "roofing-calculation-guide",
    "title": "US Roofing Calculation Guide: Squares, Shingle Bundles & Pitch Factors",
    "description": "Master US roofing material estimates with roof pitch multipliers, roofing squares, shingle bundle counts, waste factors, and worked examples for gable and hip roofs.",
    "category": "Roofing",
    "tags": [
      "roofing",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/roofing",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-26",
    "intro": [
      "Accurate US roofing estimates require translating a horizontal building footprint into actual sloped surface area using roof pitch multipliers, factoring in waste allowances (10% for gable, 15% for complex hip or valley roofs), converting square footage into roofing squares, and calculating exact shingle bundle requirements.",
      "A 20x30 horizontal roof footprint at a uniform 6:12 pitch needs 23 shingle bundles when you allow 10% waste and each bundle covers 33.3 square feet. This article also covers a second worked example for a 1,600 sq ft footprint gable roof, standard pitch factors, starter strips, ridge caps, and underlayment.",
      "Use our interactive Roofing Calculator at /calculators/roofing to run project-specific measurements, test different pitch slopes, and compute total material quantities before ordering from your supplier."
    ],
    "formula": "Roof area = horizontal footprint × √[1 + (pitch rise ÷ 12)²]; roofing squares = area ÷ 100; bundles = squares × 3 (or adjusted to product coverage)",
    "example": [
      [
        "Horizontal footprint",
        "20 ft × 30 ft",
        "600 sq ft"
      ],
      [
        "6:12 pitch multiplier",
        "√(1 + (6/12)²)",
        "1.118034"
      ],
      [
        "Sloped surface",
        "600 × 1.118034",
        "670.82 sq ft"
      ],
      [
        "Example 10% allowance",
        "670.82 × 1.10",
        "737.90 sq ft"
      ],
      [
        "Roofing squares",
        "737.90 ÷ 100",
        "7.379 squares"
      ],
      [
        "At 33.3 sq ft/bundle",
        "Round up 737.90 ÷ 33.3",
        "23 bundles"
      ]
    ],
    "sections": [
      {
        "id": "pitch-bundle-reference",
        "title": "US Roof Pitch Multiplier & Shingle Bundle Reference Table",
        "paragraphs": [
          "The pitch factor (or multiplier) accounts for the steepness of the roof, converting horizontal footprint square footage into actual sloped surface area. Standard architectural shingles typically require 3 bundles per roofing square (100 sq ft), though coverage varies by manufacturer.",
          "The reference table below outlines pitch multipliers and total shingle bundles needed for common footprint sizes (1,000, 1,500, 2,000, and 2,500 sq ft) with a standard 10% waste allowance included."
        ],
        "table": {
          "caption": "Roof Pitch Multipliers & Shingle Bundles Needed (with 10% Waste & 3 Bundles/Square)",
          "headers": [
            "Roof Pitch",
            "Pitch Multiplier",
            "1,000 sq ft Footprint",
            "1,500 sq ft Footprint",
            "2,000 sq ft Footprint",
            "2,500 sq ft Footprint"
          ],
          "rows": [
            [
              "4:12",
              "1.0541",
              "35 bundles",
              "53 bundles",
              "70 bundles",
              "87 bundles"
            ],
            [
              "6:12",
              "1.1180",
              "37 bundles",
              "56 bundles",
              "74 bundles",
              "93 bundles"
            ],
            [
              "8:12",
              "1.2019",
              "40 bundles",
              "60 bundles",
              "80 bundles",
              "100 bundles"
            ],
            [
              "10:12",
              "1.3017",
              "43 bundles",
              "65 bundles",
              "86 bundles",
              "108 bundles"
            ]
          ]
        }
      },
      {
        "id": "second-worked-example",
        "title": "Second Worked Example: 1,600 sq ft Footprint Gable Roof (6:12 Pitch)",
        "paragraphs": [
          "To demonstrate a larger residential scale, consider a home with a 1,600 square foot horizontal footprint (e.g., 40 ft × 40 ft) finished with a gable roof at a 6:12 pitch.",
          "1. Horizontal footprint area: 1,600 sq ft.\n2. 6:12 pitch multiplier: 1.118034.\n3. Sloped surface area: 1,600 × 1.118034 = 1,788.85 sq ft.\n4. Add 10% waste allowance for a simple gable roof: 1,788.85 × 1.10 = 1,967.74 sq ft.\n5. Convert to roofing squares: 1,967.74 ÷ 100 = 19.68 squares.\n6. Calculate shingle bundles at 3 bundles per square (or 33.3 sq ft per bundle): 1,967.74 ÷ 33.3 = 59.09, rounding up to 60 bundles of field shingles."
        ]
      },
      {
        "id": "waste-allowance-rules",
        "title": "Waste Allowance Rules & Accessory Materials",
        "paragraphs": [
          "Waste allowances compensate for cutting errors, starter courses, gable rakes, and hip/valley cuts. Standard guidelines recommend a 10% waste allowance for simple gable roofs, whereas hip roofs, roofs with multiple dormers, and intersecting valleys require 15% to 20% waste due to increased cutting waste.",
          "Remember that field shingle bundle counts exclude accessory products. You must separately calculate starter strips (measured in linear feet along eaves and rakes), ridge caps (measured in linear feet along ridges and hips, typically yielding ~20-30 linear feet per bundle), and underlayment rolls (synthetic felt or ice-and-water shield covering the deck)."
        ]
      },
      {
        "id": "size-comparison",
        "title": "Compare 3:12 and 6:12 roof pitches",
        "paragraphs": [
          "At 3:12 pitch, a 600-square-foot horizontal footprint gives about 618.47 square feet of sloped surface. With 10% extra, that becomes 680.31 square feet, requiring 21 bundles at 33.3 square feet each. At 6:12 pitch, the adjusted area is about 737.90 square feet and requires 23 bundles. Include overhangs in the horizontal roof measurements and estimate complex roof planes separately."
        ]
      },
      {
        "id": "section-1",
        "title": "Understand the footprint and pitch",
        "paragraphs": [
          "The footprint is the horizontal projection of the roof area being measured. Include relevant eaves and overhangs in those dimensions. Do not use interior room dimensions when they omit parts of the roof.",
          "A 6:12 pitch rises 6 inches for every 12 inches of horizontal run. The multiplier converts horizontal area to sloped area for a uniform pitch. If you already measured the actual sloped surface, do not apply the multiplier again."
        ]
      },
      {
        "id": "section-2",
        "title": "Convert squares to the product’s bundle coverage",
        "paragraphs": [
          "One roofing square is 100 square feet. Bundle coverage varies by shingle product, so the example uses an explicit 33.3 sq ft per bundle rather than assuming every product takes exactly three bundles per square. GAF’s bundle guidance explains the distinction between squares and packaging.",
          "For 737.90 adjusted square feet, divide by the selected bundle coverage and round up. Starter, hip and ridge shingles may be separate products with different coverage units. Do not assume the field-shingle bundle count includes those accessories."
        ]
      },
      {
        "id": "ordering-decisions",
        "title": "Does your measurement include the overhangs?",
        "paragraphs": [
          "If 20x30 feet describes the building and the roof projects 1 foot beyond every side, the horizontal roof footprint becomes 22x32 feet, or 704 square feet. At a uniform 6:12 pitch, that gives about 787.10 square feet of sloped surface before waste.",
          "With a 10% allowance, the adjusted surface is about 865.81 square feet. At the example's 33.3 square feet per bundle, round up to 27 bundles. That's four more than the 23-bundle example without those added overhangs. Don't add the overhang a second time if your original measurements already extend to the roof edges.",
          "Ask the supplier to list field shingles, starter strips and ridge-cap products separately. Check bundle coverage for the exact shingle, then confirm the roof's valleys, dormers and changes in pitch have been measured. Use plans or a qualified measurement service when measuring the roof directly would be unsafe."
        ]
      },
      {
        "id": "section-4",
        "title": "Use the Roofing Calculator",
        "paragraphs": [
          "Enter your roof dimensions, pitch, waste percentage, and bundle coverage into the interactive Roofing Calculator at /calculators/roofing. The tool computes sloped surface area, roofing squares, and total bundle quantities instantly.",
          "Check the drawing and supplier packaging before placing your order. Underlayment, flashing, ventilation, tear-off, disposal, labor, and tax remain separate line items in a complete roofing estimate."
        ]
      }
    ],
    "mistakes": [
      "Applying pitch to area that is already measured on the slope.",
      "Ignoring overhangs and eaves in the horizontal footprint.",
      "Using a 10% gable waste factor on a complex hip and valley roof.",
      "Assuming field shingle bundles include starter strips and ridge caps.",
      "Treating the field-shingle estimate as a complete installed roof-system price."
    ],
    "faqs": [
      {
        "question": "What is a roofing square?",
        "answer": "It is 100 square feet of finished roof surface."
      },
      {
        "question": "How many shingle bundles are in a square?",
        "answer": "Most standard architectural shingles require 3 bundles per roofing square, but always verify the manufacturer's stated bundle coverage."
      },
      {
        "question": "What waste allowance should I use for a hip roof?",
        "answer": "Use 15% to 20% waste for hip and valley roofs due to diagonal cuts, compared to 10% for simple gable roofs."
      },
      {
        "question": "How do I calculate bundles for a 1,600 sq ft footprint?",
        "answer": "For a 1,600 sq ft footprint at a 6:12 pitch with 10% waste, sloped area is 1,788.85 sq ft, waste-adjusted area is 1,967.74 sq ft (19.68 squares), requiring approximately 60 bundles."
      },
      {
        "question": "Are ridge caps and starter strips included in field bundle counts?",
        "answer": "No. Starter strips and ridge caps are specialized accessory products calculated separately using linear footage."
      }
    ],
    "sources": [
      {
        "label": "GAF: shingle bundles and roofing squares",
        "href": "https://www.gaf.com/en-us/blog/your-home/how-many-bundles-of-shingles-are-in-a-square---63a47862-f7e1-4e73-abcf-8d09917a8b8d"
      }
    ],
    "image": "/roofing-calculator-hero.webp",
    "related": [
      "/blog/how-to-calculate-roof-pitch",
      "/blog/area-calculation-guide",
      "/blog/asphalt-calculation-guide"
    ]
  },
  {
    "slug": "sod-turf-calculation-guide",
    "title": "US Sod Calculation Guide: Square Footage, Rolls, Pallets & Waste",
    "description": "Master US sod calculation methods for square footage, roll coverage, pallet counts, and waste allowances. See 200 to 5,000 sq ft reference tables and worked examples.",
    "category": "Landscaping",
    "tags": [
      "sod-turf",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/sod-turf",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-12-10",
    "intro": [
      "Performing an accurate sod calculation ensures you order the correct square footage of turf grass, rolls, and pallets for your landscaping project without running short or paying for excessive surplus.",
      "A successful project requires accounting for irregular lawn shapes, cutting waste, and supplier packaging units like 10-square-foot rolls or 450-to-500-square-foot pallets.",
      "This comprehensive guide covers US sod calculation methods, standard roll and pallet dimensions, waste allowance rules, multi-size reference tables, and two complete worked examples including a 200-square-foot patch and a 1,500-square-foot backyard with a patio cutout."
    ],
    "formula": "Order area = lawn area × (1 + allowance % ÷ 100); units = round up [order area ÷ coverage per unit]",
    "example": [
      [
        "Lawn",
        "10 ft × 20 ft",
        "200 sq ft"
      ],
      [
        "Example 10% cutting allowance",
        "200 × 1.10",
        "220 sq ft"
      ],
      [
        "Pieces covering 10 sq ft",
        "220 ÷ 10",
        "22 pieces"
      ],
      [
        "Full pallets covering 450 sq ft",
        "Round up 220 ÷ 450",
        "1 pallet"
      ],
      [
        "At illustrative $0.80/sq ft",
        "220 × $0.80",
        "$176"
      ]
    ],
    "sections": [
      {
        "id": "sod-calculation-reference",
        "title": "US Sod Calculation Reference Table for Standard Lawn Sizes",
        "paragraphs": [
          "Material quantities scale directly with net lawn square footage and cutting waste allowances. Reviewing standard coverage benchmarks helps prevent shortages during installation.",
          "The reference table below outlines net areas, waste additions, 10 sq ft roll counts, and 450 sq ft pallet requirements across five standard US lawn sizes."
        ],
        "table": {
          "caption": "US sod calculation estimates for standard lawn sizes with 5% and 10% waste allowances.",
          "headers": ["Lawn Size (sq ft)", "Net + 5% Waste", "Net + 10% Waste", "10 sq ft Rolls (+10%)", "Pallets (450 sq ft)"],
          "rows": [
            ["200 sq ft", "210 sq ft", "220 sq ft", "22 rolls", "1 pallet"],
            ["500 sq ft", "525 sq ft", "550 sq ft", "55 rolls", "2 pallets"],
            ["1,000 sq ft", "1,050 sq ft", "1,100 sq ft", "110 rolls", "3 pallets"],
            ["2,500 sq ft", "2,625 sq ft", "2,750 sq ft", "275 rolls", "7 pallets"],
            ["5,000 sq ft", "5,250 sq ft", "5,500 sq ft", "550 rolls", "13 pallets"]
          ]
        }
      },
      {
        "id": "roll-pallet-and-waste-rules",
        "title": "Roll Sizes, Pallet Coverage, and Waste Allowance Rules in Sod Calculation",
        "paragraphs": [
          "Selecting the correct product format and waste factor is critical for budget accuracy and seamless turf installation.",
          "Keep these standard industry guidelines in mind:"
        ],
        "bullets": [
          "Standard roll and slab sizes: Standard turf rolls measure 2 ft by 5 ft (covering 10 sq ft), while rectangular field slabs measure 16 in by 24 in (covering 2.67 sq ft).",
          "Pallet packaging: Standard commercial pallets typically hold between 450 and 500 sq ft of grass depending on regional supplier harvesting.",
          "Waste allowance rules: Use a 5% waste factor for simple, rectangular lawns with minimal cutting. Apply a 10% to 15% waste factor for lawns with curves, slopes, planting beds, or complex perimeters."
        ]
      },
      {
        "id": "second-worked-example",
        "title": "Worked Example: 1,500 Sq Ft Backyard Lawn with a Circular Patio Cutout",
        "paragraphs": [
          "To understand a complex residential layout, consider a backyard with a gross rectangular area of 1,500 square feet containing a circular stone patio measuring 150 square feet.",
          "First, subtract the non-turf patio area to find net lawn area: 1,500 sq ft - 150 sq ft = 1,350 sq ft.",
          "Next, apply a 10% cutting waste allowance for curved perimeter trimming around the patio and garden beds: 1,350 sq ft × 1.10 = 1,485 sq ft required.",
          "Determine individual 10 sq ft roll requirements: 1,485 ÷ 10 = 148.5, rounded up to 149 rolls.",
          "Determine full pallet requirements based on 450 sq ft per pallet: 1,485 ÷ 450 = 3.3, rounded up to 4 full pallets (or 3 pallets plus loose rolls if the supplier permits partial pallet sales)."
        ]
      },
      {
        "id": "section-1",
        "title": "Measure only the area to receive sod",
        "paragraphs": [
          "Divide the lawn into rectangles, triangles or other manageable shapes. Add those areas, then subtract patios, paths, planting beds and other surfaces that will not receive sod. For a curved edge, take multiple measurements rather than guessing one average dimension.",
          "Keep a small sketch with the section measurements. It helps avoid overlaps when you combine several areas and lets the supplier or installer review the assumptions. A measured 200 sq ft lawn is distinct from the 220 sq ft example order allowance."
        ]
      },
      {
        "id": "section-2",
        "title": "Choose the purchase unit before pricing",
        "paragraphs": [
          "Twenty-two 10-sq-ft pieces cover the adjusted example exactly. If the seller requires complete 450-sq-ft pallets, one pallet provides much more than the 220-sq-ft target. Ask whether partial pallets or individual pieces are available.",
          "Do not price 220 sq ft at a piece rate or one pallet at an area rate. Select the same unit used in the supplier’s quote. The Sod and Turf Calculator supports area, piece and pallet pricing; pallet pricing requires the actual coverage per pallet."
        ]
      },
      {
        "id": "section-3",
        "title": "Plan handling and installation with the order",
        "paragraphs": [
          "The 10% allowance is illustrative. Tight curves, islands and narrow strips can create more cutting loss than a simple rectangle. Discuss the layout with the installer before deciding on extra coverage.",
          "University of Minnesota Extension advises laying sod promptly after delivery. Schedule preparation and installation so fresh material is not left waiting while the site is still being graded. Follow local and supplier guidance for the selected grass and establishment conditions."
        ]
      },
      {
        "id": "ordering-decisions",
        "title": "The difference between needed area and paid-for area",
        "paragraphs": [
          "For the example's 220-square-foot requirement, a supplier charging an illustrative $0.80 per square foot for individual pieces would charge $176 before delivery. If the only available purchase is a full 450-square-foot pallet at the same rate, the material charge becomes $360. The required lawn coverage hasn't changed; the selling unit has.",
          "For a 500-square-foot lawn needing 550 square feet after its allowance, compare one full pallet plus 100 square feet of loose pieces with two full pallets. Ask whether the loose pieces are the same product and whether their per-square-foot price differs. Keep the supplier's actual roll coverage beside the count.",
          "Measure beds, paths and permanent features before ordering. Then arrange delivery around site readiness and the supplier's handling instructions. The estimate tells you how much surface to cover; it doesn't decide which grass suits your location or replace the product's installation guidance."
        ]
      },
      {
        "id": "section-4",
        "title": "Use the Sod and Turf Calculator",
        "paragraphs": [
          "Enter length 10 ft, width 20 ft, coverage 10 sq ft per piece and 10% waste. The result should be 22 pieces for 220 sq ft. If investigating pallet pricing, enter 450 sq ft per pallet to see the full-pallet count.",
          "At an illustrative $0.80 per square foot, the target coverage costs $176. That does not mean a full pallet will be sold for $176. Enter an actual pallet price when buying by pallet, and add delivery, preparation, installation and taxes separately."
        ]
      }
    ],
    "mistakes": [
      "Assuming every roll covers the same area.",
      "Charging only for target coverage when full pallets must be bought.",
      "Counting beds or paths as lawn.",
      "Ordering before the site is ready for installation."
    ],
    "faqs": [
      {
        "question": "How many pieces cover 200 square feet?",
        "answer": "At 10 sq ft per piece, the base count is 20. With the example 10% allowance, it is 22 pieces."
      },
      {
        "question": "How many square feet are on a pallet?",
        "answer": "Ask the supplier. Standard pallets typically range between 450 and 500 sq ft depending on the region."
      },
      {
        "question": "Is sod sold by weight?",
        "answer": "Use the supplier’s sales unit. This calculator estimates area, pieces and pallets rather than transport weight."
      },
      {
        "question": "Should I subtract flower beds?",
        "answer": "Yes, when those areas will not receive sod."
      },
      {
        "question": "Can I price a partial pallet?",
        "answer": "Only if the supplier offers it. Otherwise use the whole-pallet count and price."
      },
      {
        "question": "Does the estimate select the grass variety?",
        "answer": "No. Match the grass to the site and local growing conditions separately."
      }
    ],
    "sources": [
      {
        "label": "University of Minnesota Extension: seeding and sodding lawns",
        "href": "https://extension.umn.edu/garden-and-home/yard-and-garden/lawns-and-landscapes-in-minnesota/seeding-and-sodding-home-lawns"
      }
    ],
    "image": "/cornerspan-sod-turf-calculator-hero.webp",
    "related": [
      "/blog/topsoil-calculation-guide",
      "/blog/area-calculation-guide"
    ]
  },
  {
    "slug": "steel-calculation-guide",
    "title": "US Steel & Rebar Weight Calculation Guide: Bar Sizes, Weights & Tonnage",
    "description": "Master steel calculation and rebar weight estimation across US ASTM sizes from #3 to #8, standard stick lengths, lap splices, and total project tonnage.",
    "category": "Steel",
    "tags": [
      "steel",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/steel",
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-12-10",
    "intro": [
      "Precise steel calculation and rebar weight estimation are essential for planning concrete reinforcement, calculating structural loads, and estimating material costs on construction sites.",
      "Using the approximate diameter-squared formula, one 10-foot 12 mm solid steel bar weighs about 5.97 pounds. Ten weigh about 59.73 pounds; this estimate does not make 12 mm bar equivalent to US #4 rebar.",
      "Start with the bar designation on your material list. A metric diameter and a US rebar number aren't interchangeable just because they look close. Once the specified product is clear, you can compare its nominal weight with a supplier's quote."
    ],
    "formula": "Approximate weight (kg) = diameter² (mm) × length (m) × quantity ÷ 162; pounds = kilograms × 2.20462",
    "example": [
      [
        "Length per bar",
        "10 ft × 0.3048",
        "3.048 m"
      ],
      [
        "Ten 12 mm bars",
        "12² × 3.048 × 10 ÷ 162",
        "27.09333 kg"
      ],
      [
        "Convert to pounds",
        "27.09333 × 2.20462",
        "59.73 lb"
      ],
      [
        "At illustrative $1/lb",
        "Unrounded pounds × $1",
        "$59.73"
      ]
    ],
    "sections": [
      {
        "id": "rebar-weight-reference",
        "title": "Mastering Steel Calculation and ASTM Bar Sizes",
        "paragraphs": [
          "When performing a rebar weight calculation, engineers and contractors rely on standardized US ASTM specifications to determine rebar weight per foot, standard stick lengths, and total tonnage.",
          "Standard US reinforcing bars range from #3 to #8. Steel density is established at 490 lb/cu ft, and stock rebar is typically manufactured in 20-foot and 40-foot stick lengths. Material takeoff calculations must account for 10% to 15% lap splice and cutting waste allowances.",
          "The following reference table outlines standard US ASTM rebar sizes, nominal diameters, unit weights, and weights per 20-foot stick:"
        ]
      },
      {
        "id": "astm-table-section",
        "title": "US ASTM Rebar Weight Reference Table",
        "paragraphs": [
          "Bar Size | Nominal Diameter (in) | Nominal Diameter (mm) | Weight per Foot (lb/ft) | Weight per 20-ft Stick (lb)\n#3 | 0.375 in | 9.525 mm | 0.376 lb/ft | 7.52 lb\n#4 | 0.500 in | 12.700 mm | 0.668 lb/ft | 13.36 lb\n#5 | 0.625 in | 15.875 mm | 1.043 lb/ft | 20.86 lb\n#6 | 0.750 in | 19.050 mm | 1.502 lb/ft | 30.04 lb\n#7 | 0.875 in | 22.225 mm | 2.044 lb/ft | 40.88 lb\n#8 | 1.000 in | 25.400 mm | 2.670 lb/ft | 53.40 lb",
          "Always confirm whether your project specifications require metric reinforcement or standard US ASTM grades before finalizing your material orders."
        ]
      },
      {
        "id": "slab-example",
        "title": "Rebar Weight Calculation for a 20x20 Slab Example",
        "paragraphs": [
          "Consider a concrete slab measuring 20 feet by 20 feet reinforced with US #4 rebar spaced on a 16-inch grid in both directions.",
          "For a 20-foot span with 16-inch (1.333-foot) spacing, the number of bars in one direction is calculated as (20 ÷ 1.333) + 1, resulting in approximately 16 bars. Since the grid runs both ways (mat reinforcement), multiply by 2 directions to get 32 bars total. Each bar cut to 20 feet requires 32 × 20 = 640 linear feet of rebar.",
          "Using the nominal weight for #4 rebar (0.668 lb/ft), the base steel weight is 640 × 0.668 = 427.52 lb. Adding a standard 10% lap splice and waste allowance brings the total required weight to about 470.27 lb."
        ]
      },
      {
        "id": "size-comparison",
        "title": "Compare one, ten and twenty 10-foot bars",
        "paragraphs": [
          "Using d² × length in meters ÷ 162, one 12 mm bar at 10 feet weighs about 2.709 kilograms or 5.973 pounds. Ten weigh about 59.73 pounds and twenty about 119.46 pounds. US #4 rebar at a nominal 0.668 pound per foot weighs 6.68 pounds per 10-foot piece. Use the specified US bar designation and supplier weight when ordering."
        ]
      },
      {
        "id": "section-1",
        "title": "Collect the diameter, cut length and quantity",
        "paragraphs": [
          "List each diameter and cut length as a separate line. Ten identical straight bars can share one calculation, but different lengths should not be combined under an average unless the total length is preserved accurately. Use scheduled cut lengths when a fabrication schedule is available.",
          "The diameter-squared shortcut estimates solid round steel. It does not calculate pipe, tubing, angle or plate correctly. Those shapes need the appropriate cross-sectional area or a manufacturer’s unit-weight table."
        ]
      },
      {
        "id": "section-2",
        "title": "Understand metric diameters versus US rebar sizes",
        "paragraphs": [
          "The calculator’s 12 mm option is not US #4 rebar. A #4 bar has a nominal half-inch diameter and a published nominal weight of 0.668 lb/ft. Ten 10-foot #4 bars therefore have a nominal total weight of 66.8 lb, rather than the 59.73 lb metric-diameter example.",
          "That difference reflects different inputs, not a pounds conversion error. Use the US Rebar Weight Guide for a chart and length-based takeoff. Do not choose a bar diameter or reinforcement spacing from a weight calculator; those belong in the project design."
        ]
      },
      {
        "id": "section-3",
        "title": "Add only the allowance you actually need",
        "paragraphs": [
          "For a separate 5% allowance, multiply the unrounded base weight by 1.05 to obtain about 62.72 lb. If you buy whole 10-foot bars, the calculator rounds 10 × 1.05 up to eleven bars, weighing about 65.70 lb. Five percent is an example, not a default requirement; check the cutting plan and supplier packaging.",
          "A scheduled cut length may already include hooks or laps. Adding a second percentage for those details would overstate the requirement. If the purchase must be whole stock bars, convert the target back to pieces and price the actual order."
        ]
      },
      {
        "id": "ordering-decisions",
        "title": "A weight estimate is not a cutting schedule",
        "paragraphs": [
          "Ten pieces at 10 feet each require 100 feet of finished bar. In a simplified example, five 20-foot stock bars could supply that length if cutting allowances are ignored. Whether that layout works in practice depends on the required finished lengths, cutting method, bends and usable stock length.",
          "Keep a separate cutting list with each diameter or bar designation, finished length and piece count. Don't use a blanket waste percentage to stand in for lap lengths or bend details that should already appear on an approved schedule. Confirm the purchased lengths and any fabrication charges with the supplier.",
          "When comparing prices, check whether the quote is per piece, per pound or per ton. For standard US rebar, use the nominal weight for that bar designation to convert between those bases. The calculator's metric solid-bar approximation is useful for its stated inputs, but it should not silently replace the specified US product."
        ]
      },
      {
        "id": "section-4",
        "title": "Use USD-per-pound pricing consistently",
        "paragraphs": [
          "Choose Metric diameter, 12 mm, 10 feet length, quantity ten and no allowance to reproduce the base example in the Steel Calculator. Enter $1 per pound to obtain the illustrative $59.73 material cost. Metric weight details may also appear, but the price field is USD per pound.",
          "At a 5% allowance, the fractional target costs about $62.72 at $1/lb, while the calculator’s whole-bar purchase estimate is eleven bars and about $65.70. Delivery, cutting, bending, coating, tax and labor are not automatically included. If the quote is per kilogram, convert the rate before using a per-pound price field: dollars per pound equals dollars per kilogram divided by 2.20462."
        ]
      }
    ],
    "mistakes": [
      "Treating a metric diameter as a US bar number.",
      "Using feet in a formula that requires meters.",
      "Applying a kilogram price to pounds.",
      "Counting laps or hooks twice."
    ],
    "faqs": [
      {
        "question": "How much do ten 10-foot 12 mm bars weigh?",
        "answer": "The diameter-squared approximation gives about 27.09 kg or 59.73 lb before an allowance."
      },
      {
        "question": "Is 12 mm the same as #4 rebar?",
        "answer": "No. US #4 has a nominal 12.7 mm diameter; use its published unit weight for a US rebar takeoff."
      },
      {
        "question": "What units does the price field use?",
        "answer": "USD per pound. Convert a per-kilogram quote before entering it."
      },
      {
        "question": "Is the result an exact delivered weight?",
        "answer": "No. It is an estimate. Product tolerances, actual lengths and the supplier’s weight basis can affect the invoice."
      },
      {
        "question": "Can I use this for hollow pipe?",
        "answer": "No. Hollow sections require their actual section geometry or published weight per foot."
      },
      {
        "question": "Should I add waste to every bar schedule?",
        "answer": "Only for a defined need. Check whether the schedule and cutting plan already include the material you intend to allow for."
      }
    ],
    "sources": [
      {
        "label": "Caltrans nominal reinforcing-bar data (PDF)",
        "href": "https://dot.ca.gov/-/media/dot-media/programs/engineering/documents/bridgedesigndetails/chapter-12/202509bdd131reinforcement-a11y.pdf"
      },
      {
        "label": "CRSI bar identification",
        "href": "https://www.crsi.org/reinforcing-basics/reinforcing-steel/bar-identification/"
      }
    ],
    "image": "/images/guides/steel-12mm-10ft-weight.svg",
    "related": [
      "/blog/brick-calculation-guide",
      "/blog/area-calculation-guide"
    ],
    "imageAlt": "Ten 10-foot 12 mm solid steel bars weigh approximately 27.09 kilograms or 59.73 pounds before an allowance.",
    "imageCaption": "The diagram uses the same ten 10-foot, 12 mm bars as the worked example. It is a solid round-bar approximation, not a US #4 rebar takeoff."
  },
  {
    "slug": "brick-calculation-guide",
    "title": "US Brick Calculation Guide: Sizes, Mortar Joints, Wall Deductions & Waste",
    "description": "Learn how to perform an accurate brick calculation using standard US brick sizes, 3/8-inch mortar joints, window/door deductions, and waste allowances. See two worked examples.",
    "category": "Brick",
    "tags": [
      "brick",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/brick",
    "publishedAt": "2026-08-25",
    "modifiedAt": "2026-10-29",
    "intro": [
      "Performing an accurate brick calculation requires accounting for standard US brick dimensions, 3/8-inch mortar joints, net wall area deductions, and cutting waste. For instance, a 12x8 wall with a 3x4 window needs 605 bricks with a 5% allowance when each modular unit and joint covers 21 square inches.",
      "The window opening saves bricks, but mortar joints affect the count too. Use the brick's visible face dimensions together with the intended joint width. Dividing by the bare brick face alone makes the estimate look larger than the installed wall requires.",
      "This guide covers US brick sizes, mortar joint rules, bag yields, wall deductions, waste factors, and two complete worked examples including a 20x8 foot exterior veneer wall."
    ],
    "formula": "Bricks = round up [net wall area (sq ft) × 144 ÷ ((brick length + joint) × (brick height + joint)) × allowance factor]",
    "example": [
      [
        "Gross wall",
        "12 ft × 8 ft",
        "96 sq ft"
      ],
      [
        "Window",
        "3 ft × 4 ft",
        "12 sq ft"
      ],
      [
        "Net area",
        "96 − 12",
        "84 sq ft"
      ],
      [
        "Face module",
        "(7.625 + 0.375) × (2.25 + 0.375)",
        "21 sq in"
      ],
      [
        "Base bricks",
        "84 × 144 ÷ 21",
        "576 bricks"
      ],
      [
        "Example 5% allowance",
        "Round up 576 × 1.05",
        "605 bricks"
      ],
      [
        "At illustrative $0.80/brick",
        "605 × $0.80",
        "$484"
      ]
    ],
    "sections": [
      {
        "id": "us-brick-sizes-coverage",
        "title": "US Brick Sizes and Coverage for Your Brick Calculation",
        "paragraphs": [
          "Different US brick formats have distinct nominal face dimensions and installed coverage rates per square foot. Accounting for standard mortar joints ensures your material takeoff matches field reality.",
          "The reference table below compares standard US brick classifications with their nominal face dimensions, mortar joint specs, and approximate net count per square foot."
        ],
        "table": {
          "caption": "Nominal dimensions, mortar joints, and coverage rates for common US brick sizes.",
          "headers": ["Brick Type", "Nominal Face Size (in)", "Mortar Joint (in)", "Net Bricks per Sq Ft"],
          "rows": [
            ["Modular", "3-5/8 × 2-1/4 × 7-5/8", "3/8", "~6.86"],
            ["Standard", "2-1/4 × 3-5/8 × 8", "3/8", "~6.55"],
            ["Queen", "2-3/4 × 3-1/8 × 7-5/8", "3/8", "~5.75"],
            ["King", "2-3/4 × 3 × 9-5/8", "3/8", "~4.50"],
            ["Jumbo", "2-3/4 × 3-1/2 × 11-1/2", "3/8", "~3.30"]
          ]
        }
      },
      {
        "id": "joint-waste-mortar-rules",
        "title": "Standard Rules for Mortar Joints, Waste, and Bag Yields",
        "paragraphs": [
          "Beyond brick dimensions, successful masonry planning depends on three critical field rules regarding joints, breakage, and mortar quantities."
        ],
        "bullets": [
          "Standard 3/8-inch mortar joint rule: Standard US masonry specifications rely on 3/8-inch mortar joints horizontal and vertical. Omitting joints distorts coverage calculations by 10% to 15%.",
          "Breakage and cutting waste: Always add 5% to 10% extra material for standard running bond layouts to account for site cuts, chipped units, and corner fitting.",
          "Mortar bag yield: One standard 80-lb bag of Type N or Type S masonry mortar yields approximately 0.60 cubic feet of wet mortar, which installs roughly 35 to 40 modular bricks."
        ]
      },
      {
        "id": "second-worked-example",
        "title": "Advanced Brick Calculation: 20x8 Foot Exterior Veneer Wall",
        "paragraphs": [
          "To estimate a larger residential brick veneer assembly, consider a 20-foot-long by 8-foot-high exterior wall containing a 4x5-foot front door and a 3x3-foot window opening.",
          "First, calculate the gross wall area (20 × 8 = 160 sq ft). Next, calculate total opening deductions: the door is 20 sq ft and the window is 9 sq ft, totaling 29 square feet of deductions.",
          "Subtracting openings from the gross area yields a net wall area of 131 square feet (160 − 29). Using modular bricks with 3/8-inch joints (21 sq in per module), divide 131 by 21 (multiplying by 144) to get 897.43 base bricks. Applying a 5% cutting allowance and rounding up gives 943 bricks to order. Dividing 943 by 38 bricks per bag indicates approximately 25 bags of 80-lb Type N mortar are required."
        ]
      },
      {
        "id": "section-1",
        "title": "Measure the wall and its openings",
        "paragraphs": [
          "Measure each wall face and deduct the windows or doors that will not be filled with brick. Add returns and separate wall sections only when they are actually part of the brickwork. Keep a sketch so you do not deduct an opening twice.",
          "The example’s 84 sq ft is net wall area. It is not the building’s floor area and does not include a second brick layer. If the design uses multiple wythes or a different bond, use the appropriate detail rather than multiplying every wall by an arbitrary thickness factor."
        ]
      },
      {
        "id": "section-3",
        "title": "Apply waste before final whole-brick rounding",
        "paragraphs": [
          "The base count here is exactly 576. With an illustrative 5% allowance, the result is 604.8, so buy at least 605 individual bricks before packaging constraints. Do not round an intermediate bricks-per-square-foot value to a whole number.",
          "Cuts, corners, breakage and special shapes require consideration beyond a simple area factor. Ask the mason which allowance and special units are needed. If the supplier sells only complete packs, round the adjusted requirement to that pack size and budget for the actual purchase."
        ]
      },
      {
        "id": "section-4",
        "title": "Use the Calculator and build the budget",
        "paragraphs": [
          "Enter your wall and window dimensions, select one brick layer and choose the US modular preset. Confirm brick dimensions and a 3/8-inch joint, then enter 5% waste and the illustrative unit price. Review the result against the example’s requirements.",
          "Mortar, delivery, tax, equipment, reinforcement and labor are separate. A retaining wall also needs an appropriate engineered system and drainage; ordinary facing-brick quantity math does not establish that the wall can retain soil."
        ]
      }
    ],
    "mistakes": [
      "Using gross wall area when large openings should be deducted.",
      "Ignoring mortar joints in unit coverage calculations.",
      "Rounding bricks per square foot before calculating the wall.",
      "Forgetting to order mortar bags proportional to the brick count."
    ],
    "faqs": [
      {
        "question": "How many bricks cover one square foot?",
        "answer": "For the stated modular face and 3/8-inch joint, the geometric count is about 6.86. Other products and layouts differ."
      },
      {
        "question": "How many bricks does a 20x8 wall need?",
        "answer": "After deducting a 29 sq ft opening and adding 5% waste, the net estimate is 943 modular bricks."
      },
      {
        "question": "How many bricks does an 80-lb mortar bag lay?",
        "answer": "One 80-lb bag of Type N or S mortar lays approximately 35 to 40 modular bricks."
      },
      {
        "question": "Should I round before adding waste?",
        "answer": "Keep the raw estimate through the allowance step, then round up to whole bricks."
      },
      {
        "question": "Do I use actual or nominal brick dimensions?",
        "answer": "Use the stated unit face dimensions and intended joint for this formula, or the manufacturer’s published installed coverage."
      },
      {
        "question": "Does the price include mortar?",
        "answer": "Brick estimates cover units only. Add mortar, ties, and delivery separately."
      }
    ],
    "sources": [
      {
        "label": "Brick Industry Association: dimensioning and estimating (PDF)",
        "href": "https://www.gobrick.com/media/file/10-dimensioning-and-estimating-brick-masonry.pdf"
      },
      {
        "label": "Glen-Gery brick sizes and coverage",
        "href": "https://www.glengery.com/brick-sizes"
      }
    ],
    "image": "/brick-calculation-guide.png",
    "related": [
      "/blog/fence-calculation-guide",
      "/blog/area-calculation-guide"
    ]
  },
  {
    "slug": "area-calculation-guide",
    "title": "Area in Square Feet: 8 Shapes, Formulas & Examples",
    "description": "Calculate area in square feet for eight shapes and combined layouts. Follow rectangle, circle and triangle examples, then convert square feet to acres.",
    "category": "Measurements",
    "tags": [
      "area",
      "material-estimates",
      "construction"
    ],
    "calculatorHref": "/calculators/area",
    "exampleLink": {
      "href": "/calculators/area?example=l-shaped#area-mode",
      "label": "Try the 150 sq ft L-shaped example in the calculator"
    },
    "publishedAt": "2026-10-26",
    "modifiedAt": "2026-10-27",
    "intro": [
      "For a rectangle, multiply length by width in feet to get square feet. A 12x15-foot floor is 180 square feet, 20 square yards or about 0.00413 acre. Other shapes need their own formulas and measured dimensions.",
      "Draw the space as you measure it. For an awkward outline, a few labeled rectangles are often easier to check than one complicated calculation. Keep the sketch so you can see which surfaces you've counted and which you've left out.",
      "The Area Calculator supports eight shapes and a quantity multiplier. Its optional Multiple sections mode adds differently sized sections and subtracts openings. This article explains how to select the right dimensions and combine simple sections. It complements the detailed trapezoid article without requiring every project to fit a single rectangle."
    ],
    "formula": "Rectangle: length × width; circle: π × radius²; triangle: base × perpendicular height ÷ 2",
    "example": [
      [
        "Rectangular floor",
        "12 ft × 15 ft",
        "180 sq ft"
      ],
      [
        "Square yards",
        "180 ÷ 9",
        "20 sq yd"
      ],
      [
        "Acres",
        "180 ÷ 43,560",
        "About 0.00413 acre"
      ],
      [
        "Two identical floors",
        "180 × 2",
        "360 sq ft"
      ],
      [
        "Circular bed, 5-ft radius",
        "π × 5²",
        "About 78.54 sq ft"
      ],
      [
        "Triangle, 12-ft base and 8-ft height",
        "12 × 8 ÷ 2",
        "48 sq ft"
      ]
    ],
    "sections": [
      {
        "id": "size-comparison",
        "title": "Calculate an L-shaped area without double counting",
        "paragraphs": [
          "Split an L-shaped floor into non-overlapping rectangles. A 12x10-foot section plus a 6x5-foot section totals 120 + 30 = 150 square feet. If your measured rectangles overlap, subtract the shared area once. For a circle, use the radius rather than the diameter in πr².",
          "In Multiple sections mode, enter the two rectangles as separate Add area sections. To exclude a 2x3-foot opening, add a third rectangle and select Subtract area: 150 − 6 = 144 square feet. The calculator shows both added and removed areas so you can check the deduction."
        ]
      },
      {
        "id": "section-1",
        "title": "Choose the shape and measure the right dimensions",
        "paragraphs": [
          "A rectangle needs length and width; a square needs one side. A circle uses radius, which is half the diameter. For triangles and parallelograms, height means the perpendicular distance to the base, not the length of a sloping side.",
          "A trapezoid uses the two parallel sides and their perpendicular separation: area = (side A + side B) × height ÷ 2. An ellipse uses the two semi-axes, each half its full axis. A circular sector uses radius and central angle in degrees: area = angle ÷ 360 × π × radius²."
        ]
      },
      {
        "id": "section-2",
        "title": "Keep length conversions separate from area conversions",
        "paragraphs": [
          "Convert every input dimension to the same unit before multiplying. Twelve inches equal one foot, but 144 square inches equal one square foot because both dimensions must be converted. Similarly, one square yard equals nine square feet.",
          "For the 12 × 15 ft example, 180 sq ft equals about 0.00413 acre. A small area is not zero acres simply because a display uses too few decimal places. Keep sufficient precision for the conversion and round only the result you need to report."
        ]
      },
      {
        "id": "section-3",
        "title": "Break irregular spaces into sections",
        "paragraphs": [
          "An L-shaped floor can be measured as two non-overlapping rectangles. Calculate each area, add them, and subtract any opening that should not receive material. Keep a labeled sketch to show which dimensions belong to each section.",
          "Do not force a curved or highly irregular boundary into a rectangle without stating the approximation. For property or legal boundary measurements, use the appropriate survey information; a shape calculator is not a boundary survey. Repeated identical sections can use the quantity multiplier. For differently sized sections, choose Multiple sections and enter each part separately; the calculator combines their areas."
        ]
      },
      {
        "id": "ordering-decisions",
        "title": "How much can a small measurement error change the answer?",
        "paragraphs": [
          "A 12x15-foot rectangle is 180 square feet. If both measurements were actually 3 inches longer, the area would be 12.25 × 15.25 = 186.8125 square feet. That's about 6.81 square feet more, or 3.8%. Small differences in two dimensions compound when multiplied.",
          "Write feet and inches explicitly: 12 feet 3 inches is 12.25 feet, not 12.3 feet. Recheck dimensions near recesses or angled walls rather than adding a material allowance to hide uncertain measurements. Waste belongs to the material order; it doesn't correct the measured surface.",
          "For a combined layout, label each section and note whether the shapes overlap. Calculate each once, add the non-overlapping areas, then subtract openings if the material won't cover them. Keep the measured area separate from the later purchase quantity so the same sketch can support flooring, paint or landscaping estimates."
        ]
      },
      {
        "id": "section-4",
        "title": "Move from area to a material estimate",
        "paragraphs": [
          "Enter the rectangle’s 12 ft length and 15 ft width in the Area Calculator to obtain 180 sq ft. Choose quantity two only if both sections have those same dimensions. Change the shape to compare a circular bed or triangular area.",
          "The Area Calculator measures geometry; it does not select product coverage, layer depth or an ordering allowance. Send the area to the relevant paint, tile, paver, sod or bulk-material calculation. For example, a 10% material allowance on 180 sq ft is 198 sq ft, while a 3-inch layer over 180 sq ft is 45 cu ft. These are different operations."
        ]
      }
    ],
    "mistakes": [
      "Entering diameter in a radius field.",
      "Using a sloping side as perpendicular height.",
      "Dividing square inches by 12 instead of 144.",
      "Counting overlapping sections twice."
    ],
    "faqs": [
      {
        "question": "How many acres are 180 square feet?",
        "answer": "Divide by 43,560: approximately 0.00413 acre."
      },
      {
        "question": "Which dimensions does an ellipse need?",
        "answer": "The semi-major and semi-minor axes, each half of the corresponding full axis."
      },
      {
        "question": "How do I measure an L-shaped room?",
        "answer": "Split it into non-overlapping rectangles, calculate each area and add the results."
      },
      {
        "question": "Can I multiply area by the number of rooms?",
        "answer": "Only if the rooms have identical dimensions. Otherwise use Multiple sections, enter each room's dimensions and add their areas."
      },
      {
        "question": "Does area include waste?",
        "answer": "Geometric area does not. Apply an ordering allowance in the material estimate when appropriate."
      },
      {
        "question": "Is square footage the same as volume?",
        "answer": "No. Square footage measures surface area. Multiply by a depth in feet to obtain cubic feet."
      }
    ],
    "sources": [
      {
        "label": "OpenStax: area formulas and worked geometry",
        "href": "https://openstax.org/books/contemporary-mathematics/pages/10-6-area"
      }
    ],
    "image": "/cornerspan-area-calculator-hero.webp",
    "related": [
      "/blog/tile-calculation-guide",
      "/blog/topsoil-calculation-guide"
    ]
  },
  {
    "slug": "concrete-calculation-guide",
    "title": "Concrete for a 20x12 Slab: Cubic Yards & Bag Counts",
    "description": "Calculate concrete for a 20x12 slab. Compare 4- and 6-inch thickness, cubic yards, 60- and 80-lb premix bags, and clearly stated ordering allowances.",
    "category": "Concrete",
    "tags": [
      "concrete",
      "construction",
      "materials"
    ],
    "calculatorHref": "/calculators/concrete",
    "publishedAt": "2026-08-25",
    "modifiedAt": "2026-10-28",
    "intro": [
      "A 20x12-foot slab at 4 inches thick contains 80 cubic feet, or about 2.96 cubic yards, of concrete. An illustrative 5% ordering allowance raises the target to 84 cubic feet, or about 3.11 cubic yards. Those are different quantities: one describes the space, and the other includes extra material.",
      "Start with the dimensions on your plan, then check the actual formwork and depth before ordering. A small depth difference across a large slab can use more concrete than a percentage allowance suggests. This guide keeps the geometric volume, allowance and supplier rounding on separate lines.",
      "The slab thicknesses below are arithmetic examples, not recommendations for a driveway, footing or structural slab. Use the project specification for thickness, reinforcement and concrete requirements. Premixed concrete bags are also different from bags of Portland cement; both appear in estimating discussions but cannot be substituted for each other."
    ],
    "formula": "Rectangular volume (cu ft) = length (ft) × width (ft) × thickness (in) ÷ 12; cubic yards = cubic feet ÷ 27. Combined: cubic yards = length × width × thickness in inches ÷ 324.",
    "example": [
      [
        "Slab footprint",
        "20 ft × 12 ft",
        "240 sq ft"
      ],
      [
        "Thickness conversion",
        "4 in ÷ 12",
        "1/3 ft"
      ],
      [
        "Geometric volume",
        "240 × 4/12",
        "80 cu ft"
      ],
      [
        "Convert to cubic yards",
        "80 ÷ 27",
        "2.96296 cu yd"
      ],
      [
        "Example 5% allowance",
        "80 × 1.05",
        "84 cu ft"
      ],
      [
        "Adjusted yardage",
        "84 ÷ 27",
        "3.11111 cu yd"
      ],
      [
        "80-lb premix at 0.60 cu ft/bag",
        "Round up 84 ÷ 0.60",
        "140 bags"
      ]
    ],
    "sections": [
      {
        "id": "slab-comparison",
        "title": "Compare slab sizes and 4-inch versus 6-inch thickness",
        "paragraphs": [
          "At the same 20x12-foot footprint, changing thickness from 4 to 6 inches increases volume by 50%: 80 cubic feet becomes 120. Before an allowance, that is about 2.96 versus 4.44 cubic yards. A supplier comparing those two quantities is quoting different amounts of concrete.",
          "The table keeps 5% as a stated example so the rows are comparable. Calculate with full precision and round only the displayed yardage; confirm the actual order increment and allowance with the supplier."
        ],
        "table": {
          "caption": "Rectangular slabs: geometric volume and an illustrative 5% allowance. These thicknesses are calculation inputs, not design guidance.",
          "headers": [
            "Footprint",
            "Thickness",
            "Base cu yd",
            "With 5% (cu yd)"
          ],
          "rows": [
            [
              "10 × 10 ft",
              "4 in",
              "1.23",
              "1.30"
            ],
            [
              "12 × 12 ft",
              "4 in",
              "1.78",
              "1.87"
            ],
            [
              "20 × 12 ft",
              "4 in",
              "2.96",
              "3.11"
            ],
            [
              "20 × 12 ft",
              "6 in",
              "4.44",
              "4.67"
            ]
          ]
        }
      },
      {
        "id": "depth-check",
        "title": "Why another half inch can exceed your allowance",
        "paragraphs": [
          "If the actual average depth of the 20x12 slab is 4.5 inches, its volume is 240 × 4.5/12 = 90 cubic feet. That is 10 cubic feet more than the 4-inch estimate, an increase of 12.5%. The example 5% allowance on 80 cubic feet adds only 4 cubic feet, so it would not cover that measured difference.",
          "Take depth measurements at several points. Separate thickened edges, pads and other deeper zones when the design includes them. Where two elements meet, make sure the same concrete is not counted in both volumes. An allowance should follow the measured estimate rather than hide an uncertain depth."
        ]
      },
      {
        "id": "premix-bags",
        "title": "How many 60-lb or 80-lb concrete bags for the slab?",
        "paragraphs": [
          "QUIKRETE lists approximate yields of 0.60 cubic foot for an 80-lb bag and 0.45 cubic foot for a 60-lb bag of its Concrete Mix No. 1101. Check the data sheet for the exact product you buy; bag weight alone does not establish the yield of every mix.",
          "Divide the adjusted 84-cubic-foot target by the stated yield, then round up to whole bags. The 60-lb option needs 187 bags and provides about 84.15 cubic feet at that yield; the 80-lb option needs 140 bags. Consider handling, mixing capacity and placement logistics when comparing a large bag order with delivered concrete."
        ],
        "table": {
          "caption": "Bag counts for the same 84-cu-ft target, already including the example 5% allowance. Yields are for QUIKRETE Concrete Mix No. 1101.",
          "headers": [
            "Bag size",
            "Yield per bag",
            "Division",
            "Whole bags"
          ],
          "rows": [
            [
              "80 lb",
              "0.60 cu ft",
              "84 ÷ 0.60 = 140",
              "140"
            ],
            [
              "60 lb",
              "0.45 cu ft",
              "84 ÷ 0.45 ≈ 186.67",
              "187"
            ]
          ]
        }
      },
      {
        "id": "delivery-and-cost",
        "title": "Compare the purchased quantity and delivered price",
        "paragraphs": [
          "Suppose a ready-mix supplier offers the specified concrete in quarter-yard increments. The 3.11111-cubic-yard target would round up to 3.25 cubic yards. At an invented $150 per cubic yard, the material subtotal is $487.50. The quarter-yard increment and price are examples; ask the supplier what applies to your order.",
          "For comparison, 140 premix bags at an invented $6 each cost $840 before tax and handling. That arithmetic does not show which option has the lower complete project cost. Obtain delivery, small-load, equipment and placement charges, and compare products that meet the same project requirements.",
          "When requesting the ready-mix quote, provide the required concrete specification, quantity, placement method, site access and delivery timing. NRMCA’s ordering guidance explains why the producer needs project details in addition to yardage. Record the agreed allowance so it is not added a second time."
        ]
      },
      {
        "id": "footings-beams-columns",
        "title": "Calculate footings, beams and columns separately",
        "paragraphs": [
          "For rectangular elements, use length × width × depth with all three measurements in feet. The examples below show volume only; their dimensions do not establish whether an element is structurally suitable.",
          "For a round column, use π × radius² × height. A 12-inch-diameter, 8-foot-tall cylinder has a radius of 0.5 foot and a volume of about 6.28 cubic feet. Using the 1-foot diameter as the radius would make that result four times too large.",
          "If the 80-cu-ft slab, 30-cu-ft footing and 15-cu-ft beam are genuinely separate, non-overlapping volumes, their total is 125 cubic feet, or about 4.63 cubic yards before an allowance. Do not add a full beam volume where part of it is already included in the slab."
        ],
        "table": {
          "caption": "Illustrative rectangular element dimensions, before any allowance.",
          "headers": [
            "Element",
            "Dimensions in feet",
            "Volume"
          ],
          "rows": [
            [
              "Footing",
              "30 × 2 × 0.5",
              "30 cu ft"
            ],
            [
              "Beam",
              "20 × 0.75 × 1",
              "15 cu ft"
            ],
            [
              "Column",
              "1.5 × 1.5 × 10",
              "22.5 cu ft"
            ]
          ]
        }
      },
      {
        "id": "use-calculator",
        "title": "Reproduce the slab volume in the Concrete Calculator",
        "paragraphs": [
          "Enter a length of 20 Feet, width of 12 Feet and depth of 4 Inch. The geometric volume should correspond to 80 cubic feet, approximately 2.96 cubic yards or 2.265 cubic meters. Keep the depth unit in inches rather than entering the number 4 as feet.",
          "The calculator also estimates separate cement, sand and aggregate quantities from its mix-ratio assumptions. Its cement-bag count uses 94-lb Portland cement bags; it is not the 80-lb premixed-concrete bag count in this article. Calculate premix bags from finished volume and the selected product’s yield as shown above.",
          "Use the geometric volume result to check the measurements. Apply the agreed ordering allowance and supplier increment separately. Neither the calculator’s ingredient estimate nor this quantity guide replaces a specified concrete mix or structural design."
        ]
      }
    ],
    "mistakes": [
      "Entering a thickness in inches while leaving the unit set to feet.",
      "Rounding 4/12 to 0.3 before calculating the slab volume.",
      "Treating 94-lb cement bags as 80-lb bags of premixed concrete.",
      "Counting an overlap between a slab, beam or footing twice.",
      "Comparing material-only prices with a delivered or installed quote."
    ],
    "faqs": [
      {
        "question": "How much concrete is needed for a 20x12 slab at 4 inches?",
        "answer": "The geometric volume is 80 cubic feet, or about 2.96 cubic yards. The illustrative 5% allowance used here raises it to 84 cubic feet, or about 3.11 cubic yards before supplier rounding."
      },
      {
        "question": "How many 80-lb concrete bags does the example need?",
        "answer": "At a stated yield of 0.60 cubic foot per bag, the 84-cubic-foot adjusted target needs 140 bags. Check your selected product’s yield before using that count."
      },
      {
        "question": "How many cubic feet are in one cubic yard?",
        "answer": "One cubic yard contains 27 cubic feet. Divide cubic feet by 27 to convert a volume to cubic yards."
      },
      {
        "question": "Does a 6-inch slab use twice as much as a 4-inch slab?",
        "answer": "No. With the same footprint, 6 ÷ 4 = 1.5, so it uses 50% more concrete. The appropriate thickness must come from the project design."
      },
      {
        "question": "Is 5% extra always enough?",
        "answer": "No. It is the allowance chosen for these examples. Check actual depth, formwork, excavation and the supplier’s guidance before agreeing on an order."
      },
      {
        "question": "Why does the calculator show a different cement-bag number?",
        "answer": "Its cement-bag result estimates one ingredient using 94-lb Portland cement bags. The bags in this article contain premixed concrete, including aggregates, and are counted using finished-volume yield."
      }
    ],
    "sources": [
      {
        "label": "QUIKRETE Concrete Mix No. 1101: bag sizes and yield (PDF)",
        "href": "https://www.quikrete.com/pdfs/data_sheet-concrete%20mix%201101.pdf"
      },
      {
        "label": "NRMCA CIP 31: ordering ready mixed concrete (PDF)",
        "href": "https://www.nrmca.org/wp-content/uploads/2021/01/31pr.pdf"
      }
    ],
    "image": null,
    "related": [
      "/guides/concrete-volume",
      "/blog/square-footage-calculation-guide",
      "/blog/gravel-calculation-guide"
    ]
  },
  {
    "slug": "square-footage-calculation-guide",
    "title": "Square Footage for Flooring: Feet, Inches & Cartons",
    "description": "Calculate room square footage with feet and inches. Follow L-shaped room and wall examples, then compare flooring waste, carton coverage and purchase costs.",
    "category": "Measurements",
    "tags": [
      "square-footage",
      "area",
      "measurements"
    ],
    "calculatorHref": "/calculators/square-footage",
    "publishedAt": "2026-08-25",
    "modifiedAt": "2026-10-28",
    "intro": [
      "For a rectangular surface, multiply length by width in feet. A 12x10-foot room is 120 square feet. If the measurements include inches, convert those inches before multiplying: 10 ft 6 in by 12 ft 3 in is 10.5 × 12.25 = 128.625 square feet.",
      "Keep the measured area and the amount you buy separate. Flooring comes in cartons, paint has a coverage rate, and concrete needs a thickness as well as an area. This guide follows a room measurement through those decisions instead of stopping at length times width.",
      "The examples use US feet and inches. Prices, carton coverage and the 10% cutting allowance are illustrative inputs. Use your product’s coverage and installation instructions when turning the measurement into an order."
    ],
    "formula": "Square feet = (length feet + length inches ÷ 12) × (width feet + width inches ÷ 12). For several sections, add their non-overlapping areas and subtract only surfaces excluded from the project.",
    "example": [
      [
        "Room length",
        "10 ft + 6/12 ft",
        "10.5 ft"
      ],
      [
        "Room width",
        "12 ft + 3/12 ft",
        "12.25 ft"
      ],
      [
        "Measured area",
        "10.5 × 12.25",
        "128.625 sq ft"
      ],
      [
        "Example 10% allowance",
        "128.625 × 1.10",
        "141.4875 sq ft"
      ],
      [
        "Cartons covering 23.5 sq ft each",
        "Round up 141.4875 ÷ 23.5",
        "7 cartons"
      ],
      [
        "Actual purchased coverage",
        "7 × 23.5",
        "164.5 sq ft"
      ],
      [
        "At an illustrative $68 per carton",
        "7 × $68",
        "$476"
      ]
    ],
    "sections": [
      {
        "id": "room-comparison",
        "title": "Compare room dimensions without rounding the area early",
        "paragraphs": [
          "A room described as approximately 10x12 may measure 10 ft 6 in by 12 ft 3 in. That adds 8.625 square feet compared with a 120-square-foot rectangle, before any cutting allowance. Measure rather than ordering from a rounded room description.",
          "Six inches is half a foot, so 10 ft 6 in becomes 10.5 ft, not 10.6 ft. The table shows several complete calculations. Keep the unrounded result until the final display or package-count step."
        ],
        "table": {
          "caption": "Measured rectangular areas. The last column uses an example 10% allowance before package rounding.",
          "headers": [
            "Dimensions",
            "Calculation in feet",
            "Area (sq ft)",
            "With 10% (sq ft)"
          ],
          "rows": [
            [
              "12 ft × 10 ft",
              "12 × 10",
              "120",
              "132"
            ],
            [
              "10 ft 6 in × 12 ft",
              "10.5 × 12",
              "126",
              "138.6"
            ],
            [
              "10 ft 6 in × 12 ft 3 in",
              "10.5 × 12.25",
              "128.625",
              "141.4875"
            ],
            [
              "15 ft × 20 ft",
              "15 × 20",
              "300",
              "330"
            ]
          ]
        }
      },
      {
        "id": "l-shaped-room",
        "title": "Measure an L-shaped room, closet or separate section",
        "paragraphs": [
          "Sketch the outline and divide it into rectangles that do not overlap. A 10x8-foot main section and a 6x5-foot side section total 80 + 30 = 110 square feet. If a closet is already inside the measured main rectangle, do not add it again.",
          "Only subtract a permanent opening or excluded area when the finish will not cover it. In the example below, an excluded 2x3-foot opening removes 6 square feet, leaving 104. Confirm the installation plan before deducting cabinet or appliance footprints.",
          "For several different measurements, the Area Calculator’s Multiple sections mode can add the sections and subtract openings. It also lets you transfer the resulting area to Tile or to Paint’s known-surface mode. For paint, measure the actual walls or ceiling you intend to coat."
        ],
        "table": {
          "caption": "L-shaped room example with one excluded opening; sections must not overlap.",
          "headers": [
            "Section",
            "Calculation",
            "Area change"
          ],
          "rows": [
            [
              "Main section",
              "10 ft × 8 ft",
              "+80 sq ft"
            ],
            [
              "Side section",
              "6 ft × 5 ft",
              "+30 sq ft"
            ],
            [
              "Excluded opening",
              "2 ft × 3 ft",
              "−6 sq ft"
            ],
            [
              "Net area",
              "80 + 30 − 6",
              "104 sq ft"
            ]
          ]
        }
      },
      {
        "id": "flooring-cartons",
        "title": "Turn square footage into whole flooring cartons",
        "paragraphs": [
          "Use the coverage printed on the carton. Divide the area including your chosen allowance by that coverage, then round up to a whole carton. Lowe’s flooring planner uses this area-to-carton approach; the exact allowance and installation details still depend on the selected product.",
          "For the 128.625-square-foot room with 10% extra, the target is 141.4875 square feet. Six cartons covering 23.5 square feet each provide only 141 square feet, so the example needs seven. Rounding the target down to 141 before counting cartons would hide that shortfall.",
          "The following two products use invented prices to demonstrate a comparison. A lower carton price does not always mean a lower room total. Compare the same required coverage and the actual number of cartons you must buy. Underlayment, trim, transitions, delivery, tax and labor are separate."
        ],
        "table": {
          "caption": "Two hypothetical carton offers for a 141.4875-sq-ft target. These are example prices, not supplier quotes.",
          "headers": [
            "Offer",
            "Coverage/carton",
            "Price/carton",
            "Cartons",
            "Purchased sq ft",
            "Material total"
          ],
          "rows": [
            [
              "A",
              "23.5 sq ft",
              "$68",
              "7",
              "164.5",
              "$476"
            ],
            [
              "B",
              "20 sq ft",
              "$60",
              "8",
              "160",
              "$480"
            ]
          ]
        }
      },
      {
        "id": "wall-area",
        "title": "Keep wall area separate from floor area",
        "paragraphs": [
          "One wall 12 feet wide and 8 feet high has 96 square feet of surface. Deducting a 3x4-foot window leaves 84 square feet of wall finish. That wall calculation says nothing about the floor area of the room.",
          "For four rectangular walls of equal height, use 2 × (room length + room width) × wall height, then account for unpainted openings. A 12x10 room with 8-foot walls has 352 square feet of gross wall area and a separate 120-square-foot flat ceiling. Sloped ceilings and varying wall heights need their actual dimensions.",
          "Apply paint coats and product coverage after finding the painted surface area. A floor-covering waste percentage should not automatically become a paint allowance or an extra coat."
        ]
      },
      {
        "id": "units-and-scope",
        "title": "Convert square units and distinguish area from volume",
        "paragraphs": [
          "There are 144 square inches in one square foot, because both sides of a 12-inch square are converted. Divide square inches by 144, not by 12. Divide square feet by 9 for square yards; multiply by 0.09290304 for square meters.",
          "For example, 180 square feet equals 20 square yards or about 16.72 square meters. Concrete volume needs another measurement: a 4-inch layer over 180 square feet is 180 × 4/12 = 60 cubic feet, about 2.22 cubic yards before an allowance.",
          "These are material-planning measurements. A flooring estimate is not a certified measurement of a home’s advertised living area. If a listing, appraisal or permit requires a particular measurement method, use the rules and professional measurements appropriate to that purpose."
        ]
      },
      {
        "id": "use-calculator",
        "title": "Enter feet and inches in the Square Footage Calculator",
        "paragraphs": [
          "Choose Rectangle and the ft & in input option. Enter length 10 feet 6 inches, width 12 feet 3 inches and quantity 1. With waste at zero, the measured area is 128.625 square feet, which may display rounded. A 10% allowance produces 141.4875 square feet before packaging.",
          "Keep full precision when dividing by carton coverage. The Square Footage Calculator’s area-price estimate is different from the cost of whole cartons; use the actual carton count and price for the purchase comparison above.",
          "Quantity is suitable for identical sections. Measure differently sized rooms separately or combine them in the Area Calculator’s Multiple sections mode. Keep a labeled sketch so each room, closet and opening appears only once."
        ]
      }
    ],
    "mistakes": [
      "Entering 10 ft 6 in as 10.6 feet instead of 10.5 feet.",
      "Adding a closet that is already included in the room rectangle.",
      "Rounding the target area down before calculating whole cartons.",
      "Using floor area as the paintable wall area.",
      "Adding the same cutting allowance in both the area and material calculator."
    ],
    "faqs": [
      {
        "question": "How do I calculate square footage with feet and inches?",
        "answer": "Divide each inch measurement by 12, add it to the feet, then multiply the two dimensions. For 10 ft 6 in by 12 ft 3 in, calculate 10.5 × 12.25 = 128.625 square feet."
      },
      {
        "question": "How many square feet are in a 12x10 room?",
        "answer": "A rectangular room measuring exactly 12 feet by 10 feet has 120 square feet. Additional closets or alcoves should be counted only when they are outside that measured rectangle."
      },
      {
        "question": "How do I measure an L-shaped room?",
        "answer": "Split it into non-overlapping rectangles, calculate each area and add the results. Subtract any excluded opening once. The example here totals 110 square feet before a 6-square-foot opening, or 104 afterward."
      },
      {
        "question": "Should I add 10% to every measurement?",
        "answer": "No. Preserve the measured area, then choose an allowance for the actual material and layout. Ten percent is the example used here, not a requirement for every project."
      },
      {
        "question": "Why are seven cartons needed when six almost cover the target?",
        "answer": "Six cartons at 23.5 square feet provide 141 square feet, below the example’s 141.4875-square-foot target. Whole-carton rounding gives seven; check actual coverage and allowance before ordering."
      },
      {
        "question": "Is a square foot the same as a cubic foot?",
        "answer": "No. Square feet measure surface area. Multiply that area by a depth in feet to get cubic feet of volume."
      }
    ],
    "sources": [
      {
        "label": "Lowe’s wood and laminate flooring project planner (PDF)",
        "href": "https://www.lowes.com/pdf/project-planner.pdf"
      }
    ],
    "image": "/square-footage-guide.webp",
    "imageAlt": "How to calculate square footage: CornerSpan measurement guide",
    "related": [
      "/blog/how-to-use-a-construction-calculator",
      "/blog/area-calculation-guide",
      "/blog/tile-calculation-guide",
      "/blog/paint-calculation-guide",
      "/blog/concrete-calculation-guide"
    ]
  }
];

export const calculatorArticles: CalculatorArticle[] = articles.map(article => {
  const illustration = articleImages[`/blog/${article.slug}`];
  return illustration ? { ...article, image: illustration.src, imageAlt: illustration.alt, imageCaption: illustration.caption, modifiedAt: article.modifiedAt > "2026-10-29" ? article.modifiedAt : "2026-10-29" } : article;
});
