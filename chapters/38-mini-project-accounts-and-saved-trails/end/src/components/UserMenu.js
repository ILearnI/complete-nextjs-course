import Link from "next/link";
import { logout } from "@/app/auth/actions";
import { findUserById } from "@/dal/users";
import { getSession } from "@/lib/session";

export default async function UserMenu() {
  const session = await getSession();
  const user = session ? await findUserById(session.userId) : null;

  if (!user) {
    return (
      <>
        <Link href="/login">Log in</Link>
        <Link href="/signup">Sign up</Link>
      </>
    );
  }
  return (
    <>
      <Link href="/account">{`Hi, ${user.name}`}</Link>
      <form action={logout}>
        <button type="submit">Log out</button>
      </form>
    </>
  );
}
