import { getCurrentUser } from "@/dal/auth";

export default async function AccountPanel() {
  const user = await getCurrentUser();
  return <p className="mt-4">{`Signed in as ${user.name} (${user.email}).`}</p>;
}
