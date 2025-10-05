import { useSession } from "next-auth/react";

export async function fetchProtectedData() {
  const { data: session } = useSession();
  const res = await fetch(`${process.env.NEXT_PUBLIC_DJANGO_API_URL}/api/protected/`, {
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
    },
  });
  return res.json();
}
