import { PageHeader } from "@/components/media/PageHeader";
import { GalleryBrowser } from "@/components/GalleryBrowser";

export default function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Photos"
        title="Our Gallery"
        text="Ceremonies, cottages, lawns and gardens at GreenTulip Gardens"
      />
      <GalleryBrowser />
    </>
  );
}
