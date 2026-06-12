export type ProductMediaType = "image" | "video";

export interface ProductColor {
  id: string;
  name: string;
  swatchSrc: string;
}

export interface GallerySlide {
  id: string;
  type: ProductMediaType;
  src: string;
  alt: string;
  posterSrc?: string;
}

export interface ProductDetails {
  name: string;
  subtitle: string;
  price: string;
  colors: ProductColor[];
}

export interface CompleteTheLookItem {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  imageSrc: string;
}

export interface ShopTheLookItem {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  imageSrc: string;
}

export interface RelatedProduct {
  id: string;
  name: string;
  price: string;
  imageSrc: string;
}

export interface UgcItem {
  id: string;
  src: string;
  handle: string;
  caption: string;
}

export const product: ProductDetails = {
  name: "Tabby 26",
  subtitle: "Shoulder bag — With Pillow Quilting",
  price: "$575",
  colors: [
    {
      id: "black",
      name: "Black",
      swatchSrc: "/products/tabby26/cp150_b4bk_a0.webp",
    },
    {
      id: "black-silver",
      name: "Black (Silver)",
      swatchSrc: "/products/tabby26/cp150_lhblk_a0.webp",
    },
    {
      id: "black-matte",
      name: "Black (Matte)",
      swatchSrc: "/products/tabby26/cp150_v5blk_a0.webp",
    },
    {
      id: "chalk",
      name: "Chalk",
      swatchSrc: "/products/tabby26/cp150_b4ha_a0.webp",
    },
    {
      id: "maple",
      name: "Maple",
      swatchSrc: "/products/tabby26/cp150_b4mpl_a0.webp",
    },
  ],
};

export const gallerySlides: GallerySlide[] = [
  {
    id: "tabby-spin-video",
    type: "video",
    src: "/products/tabby26/spin_cp150_b4bk_v2_p3.mp4",
    alt: "360 spin video of the Tabby 26 shoulder bag",
    posterSrc: "/products/tabby26/cp150_b4bk_a0.webp",
  },
  {
    id: "tabby-a92",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a92.webp",
    alt: "Model wearing the Tabby 26 shoulder bag in black pillow quilting",
  },
  {
    id: "tabby-a0",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a0.webp",
    alt: "Tabby 26 shoulder bag in black pillow quilting, front view",
  },
  {
    id: "tabby-a3",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a3.webp",
    alt: "Tabby 26 shoulder bag detail in black pillow quilting",
  },
  {
    id: "tabby-a5",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a5.webp",
    alt: "Tabby 26 shoulder bag angled view in black leather",
  },
  {
    id: "tabby-a6",
    type: "image",
    src: "/products/tabby26/cp150_a6.webp",
    alt: "Tabby 26 shoulder bag close-up detail",
  },
  {
    id: "tabby-a8",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a8.webp",
    alt: "Tabby 26 shoulder bag side profile in black pillow quilting",
  },
  {
    id: "tabby-a61",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a61.webp",
    alt: "Tabby 26 shoulder bag hardware and leather texture detail",
  },
  {
    id: "tabby-a88",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a88.webp",
    alt: "Tabby 26 shoulder bag studio photo with model",
  },
  {
    id: "tabby-a99",
    type: "image",
    src: "/products/tabby26/cp150_b4bk_a99.webp",
    alt: "Tabby 26 shoulder bag full body shot",
  },
  {
    id: "tabby-product-video",
    type: "video",
    src: "/products/tabby26/tabbysb26pillowqlt_cp150_lhblk_v1_p2.mp4",
    alt: "Product campaign video featuring the Tabby 26 shoulder bag",
    posterSrc: "/products/tabby26/cp150_b4bk_a92.webp",
  },
];

export const completeTheLookItems: CompleteTheLookItem[] = [
  {
    id: "ctl-cherry-bag-charm",
    name: "Cherry Bag Charm",
    subtitle: "Polished brass hardware",
    price: "$45",
    imageSrc: "/products/tabby26/cp150_b4bk_a61.webp",
  },
  {
    id: "ctl-signature-chain-strap",
    name: "Signature Chain Strap",
    subtitle: "Detachable shoulder chain",
    price: "$68",
    imageSrc: "/products/tabby26/cp150_b4bk_a8.webp",
  },
  {
    id: "ctl-bag-strap-extender",
    name: "Bag Strap Extender",
    subtitle: "Adjustable fit extension",
    price: "$38",
    imageSrc: "/products/tabby26/cp150_b4bk_a5.webp",
  },
  {
    id: "ctl-leather-care-kit",
    name: "Leather Care Kit",
    subtitle: "Protective care essentials",
    price: "$28",
    imageSrc: "/products/tabby26/cp150_b4bk_a3.webp",
  },
];

export const shopTheLookItems: ShopTheLookItem[] = [
  {
    id: "stl-tabby-26",
    name: "Tabby 26",
    subtitle: "Shoulder bag — With Pillow Quilting",
    price: "$575",
    imageSrc: "/products/tabby26/cp150_b4bk_a0.webp",
  },
  {
    id: "stl-denim-trucker",
    name: "Denim Trucker Jacket",
    subtitle: "Relaxed fit in indigo wash",
    price: "$395",
    imageSrc: "/products/tabby26/cp150_b4bk_a92.webp",
  },
];

export const relatedProducts: RelatedProduct[] = [
  {
    id: "related-tabby-black",
    name: "Tabby Shoulder Bag 26",
    price: "$550",
    imageSrc: "/products/tabby26/cp150_b4bk_a88.webp",
  },
  {
    id: "related-tabby-chalk",
    name: "Tabby Shoulder Bag 26",
    price: "$550",
    imageSrc: "/products/tabby26/cp150_a6.webp",
  },
  {
    id: "related-tabby-quilted",
    name: "Tabby Shoulder Bag 26",
    price: "$550",
    imageSrc: "/products/tabby26/cp150_b4bk_a99.webp",
  },
  {
    id: "related-tabby-signature",
    name: "Tabby Shoulder Bag 26",
    price: "$550",
    imageSrc: "/products/tabby26/cp150_b4bk_a61.webp",
  },
];

export const ugcItems: UgcItem[] = [
  {
    id: "ugc-7425229794364689669",
    src: "/ugc/TikDownloader.io_7425229794364689669.mp4",
    handle: "@coach.ny",
    caption: "Street style mirror check with the Tabby 26 in black.",
  },
  {
    id: "ugc-7339695771966721326",
    src: "/ugc/TikDownloader.io_7339695771966721326.mp4",
    handle: "@coach.ny",
    caption: "Downtown styling clip featuring the shoulder strap fit.",
  },
  {
    id: "ugc-7607936722978082078",
    src: "/ugc/TikDownloader.io_7607936722978082078.mp4",
    handle: "@coach.ny",
    caption: "Night-out look with close-up details of the quilting.",
  },
  {
    id: "ugc-7613441249730628886",
    src: "/ugc/TikDownloader.io_7613441249730628886.mp4",
    handle: "@coach.ny",
    caption: "Quick fit check showcasing one-thumb wearability.",
  },
  {
    id: "ugc-7631755996624391437",
    src: "/ugc/TikDownloader.io_7631755996624391437.mp4",
    handle: "@coach.ny",
    caption: "On-the-go clip highlighting the bag silhouette.",
  },
  {
    id: "ugc-7574800939584851231",
    src: "/ugc/TikDownloader.io_7574800939584851231.mp4",
    handle: "@coach.ny",
    caption: "Close-up styling moment with hardware detail.",
  },
];
