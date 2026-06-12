import type { Metadata } from "next";

import ActionBar from "@/components/ActionBar";
import AddedToBagDrawer from "@/components/AddedToBagDrawer";
import ColorDrawer from "@/components/ColorDrawer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import MoreLikeThis from "@/components/MoreLikeThis";
import MorePhotos from "@/components/MorePhotos";
import { PdpProvider } from "@/components/PdpProvider";
import ProductMeta from "@/components/ProductMeta";
import ShopTheLook from "@/components/ShopTheLook";
import UgcImmersive from "@/components/UgcImmersive";
import UgcStrip from "@/components/UgcStrip";
import {
  completeTheLookItems,
  gallerySlides,
  product,
  relatedProducts,
  shopTheLookItems,
  ugcItems,
} from "@/lib/product";

export const metadata: Metadata = {
  title: "Tabby 26 PDP Prototype",
  description:
    "Mobile-first Coach PDP prototype for Tabby 26 with gallery, social proof, and interactive add-to-bag flows.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-page-surface">
      <PdpProvider>
        <div className="mx-auto flex w-full max-w-[430px] flex-col px-page-x pb-10 pt-page-top">
          <Header />
          <ProductMeta
            name={product.name}
            subtitle={product.subtitle}
            price={product.price}
          />

          <div className="mt-section flex flex-col gap-section">
            <Gallery slides={gallerySlides} />
            <UgcStrip items={ugcItems} />
            <ShopTheLook items={shopTheLookItems} />
            <MorePhotos slides={gallerySlides} />
            <MoreLikeThis items={relatedProducts} />
            <ActionBar />
            <ColorDrawer isOpen={false} />
            <AddedToBagDrawer isOpen={false} items={completeTheLookItems} />
            <UgcImmersive
              isOpen={false}
              activeUgcIndex={0}
              items={ugcItems}
            />
          </div>
        </div>
      </PdpProvider>
    </main>
  );
}
