import { ProductsClient } from "@/components/pages/ProductsClient";

export const metadata = {
  title: "Products & MaaS Platform",
  description:
    "Explore Monitoring-as-a-Service (MaaS), the GigaOps enterprise platform, offline Frontline Mobile, SPEED Process Safety, and Giga AI.",
};

export default function ProductsPage() {
  return (
    <ProductsClient
      heroVideoSrc="/media/videos/products-hero.mp4"
      maasVideoSrc="/media/videos/products-maas.mp4"
      mobileVideoSrc="/media/videos/products-mobile.mp4"
      speedVideoSrc="/media/videos/products-speed.mp4"
    />
  );
}
