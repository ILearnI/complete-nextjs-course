import { trails } from "@/data/trails";
import Modal from "@/components/Modal";
import PhotoContent from "@/components/PhotoContent";

export function generateStaticParams() {
  return trails.map((trail) => ({ slug: trail.slug }));
}

export default async function PhotoModal({ params }) {
  const { slug } = await params;
  return (
    <Modal>
      <PhotoContent slug={slug} />
    </Modal>
  );
}
