import Team from "./team";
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
      <TrailStats />
      <Forecast />
      <SiteName />
      <ServerInfo />
    </main>
  );
}
