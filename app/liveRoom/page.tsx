import type { Metadata } from "next";
import RedirectHandler from "./redirect-handler";

const DOMAIN = "pandalive-link.vercel.app";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** Serializes the incoming search params back into a query string. */
function toQueryString(
  params: Record<string, string | string[] | undefined>
): string {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      value.forEach((v) => sp.append(key, v));
    } else if (value !== undefined) {
      sp.append(key, value);
    }
  }
  return sp.toString();
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const query = toQueryString(params);
  const liveUrl = `https://${DOMAIN}/liveRoom${query ? `?${query}` : ""}`;

  return {
    title: "Join Live on pandalive",
    description:
      "Someone invited you to watch a live stream on pandalive! Tap to join now.",
    openGraph: {
      title: "Join Live on pandalive",
      description:
        "Someone invited you to watch a live stream on pandalive! Tap to join now.",
      url: liveUrl,
      siteName: "pandalive",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Join Live on pandalive",
      description: "Tap to join a live stream on pandalive!",
    },
  };
}

export default async function LiveRoomPage({ searchParams }: Props) {
  const params = await searchParams;
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const query = toQueryString(params);

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #96C0FF 0%, #FD83FF 100%)",
        color: "#fff",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
        pandalive
      </h1>
      <p style={{ fontSize: "1.1rem", opacity: 0.9, maxWidth: 480 }}>
        You&apos;ve been invited to join a live stream!
      </p>

      {id ? (
        <RedirectHandler query={query} />
      ) : (
        <p style={{ marginTop: "1rem", opacity: 0.8 }}>
          Invalid or missing live room link.
        </p>
      )}
    </main>
  );
}
