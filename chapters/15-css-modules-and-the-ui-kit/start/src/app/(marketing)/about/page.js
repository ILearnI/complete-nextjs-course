import Team from "./team";
import Callout from "@/components/Callout";
import Button from "@/components/Button";
import TrailStats from "@/components/TrailStats";
import Forecast from "@/components/Forecast";
import SiteName from "@/components/SiteName";
import ServerInfo from "@/components/ServerInfo";

export const metadata = {
  title: "About Trailhead",
  description: "Who we are, and why we build Trailhead.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-semibold">About Trailhead</h1>
      <p className="mt-4 text-zinc-600">
        A trail guide and community for people who love the outdoors.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Who we are</h2>
      <Team />
      <Callout>Every trail guide on Trailhead is free to read.</Callout>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-4 text-center">6 trails</div>
        <div className="rounded-xl border p-4 text-center">48 km</div>
        <div className="rounded-xl border p-4 text-center">120 reviews</div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button>Browse trails</Button>
        <Button variant="outline">Read reviews</Button>
        <Button variant="ghost" size="sm" className="ml-auto">Hide</Button>
        <Button disabled>Coming soon</Button>
      </div>
      <TrailStats />
      <Forecast />
      <SiteName />
      <ServerInfo />
    </main>
  );
}
