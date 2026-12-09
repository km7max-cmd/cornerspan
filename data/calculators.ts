export type CalculatorItem = {
  slug: string;
  title: string;
  href: string;
};

export const calculators: CalculatorItem[] = [
  {
    "slug": "area",
    "title": "Area Calculator",
    "href": "/calculators/area"
  },
  {
    "slug": "asphalt",
    "title": "Asphalt Calculator",
    "href": "/calculators/asphalt"
  },
  {
    "slug": "brick",
    "title": "Brick Calculator",
    "href": "/calculators/brick"
  },
  {
    "slug": "concrete",
    "title": "Concrete Calculator",
    "href": "/calculators/concrete"
  },
  {
    "slug": "fence",
    "title": "Fence Calculator",
    "href": "/calculators/fence"
  },
  {
    "slug": "gravel",
    "title": "Gravel Calculator",
    "href": "/calculators/gravel"
  },
  {
    "slug": "paint",
    "title": "Paint Calculator",
    "href": "/calculators/paint"
  },
  {
    "slug": "paver",
    "title": "Paver Calculator",
    "href": "/calculators/paver"
  },
  {
    "slug": "roofing",
    "title": "Roofing Calculator",
    "href": "/calculators/roofing"
  },
  {
    "slug": "sod-turf",
    "title": "Sod Turf Calculator",
    "href": "/calculators/sod-turf"
  },
  {
    "slug": "square-footage",
    "title": "Square Footage Calculator",
    "href": "/calculators/square-footage"
  },
  {
    "slug": "steel",
    "title": "Steel Calculator",
    "href": "/calculators/steel"
  },
  {
    "slug": "tile",
    "title": "Tile Calculator",
    "href": "/calculators/tile"
  },
  {
    "slug": "topsoil",
    "title": "Topsoil Calculator",
    "href": "/calculators/topsoil"
  }
];

export const guideRoutes: string[] = [
  "/guides/brick-calculation",
  "/guides/concrete-volume",
  "/guides/steel-weight",
  "/guides/us-brick-sizes"
];
