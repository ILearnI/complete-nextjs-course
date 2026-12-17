import Promo from "./Promo";
import Stats from "./Stats";
import TopReviews from "./TopReviews";

export default function SluggishPage() {
  return (
    <main className="mx-auto max-w-3xl p-4 md:p-8">
      <Promo />
      <h1 className="text-3xl font-semibold">Alpine Lake Loop</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="http://localhost:4001/alpine-lake.jpg"
        alt="The alpine lake, under the peaks"
        className="mt-4 w-full rounded-xl"
      />
      <p className="mt-4">
        A loop around a glacial lake, under the peaks. Bring water, and a jacket.
      </p>
      <Stats />
      <TopReviews />
    </main>
  );
}
