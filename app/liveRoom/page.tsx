import type { Metadata } from "next";
import RedirectHandler from "./redirect-handler";

const DOMAIN = "link-pandalive.vercel.app";

type Props = {
  searchParams: Promise<{ id?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { id } = await searchParams;
  const liveUrl = `https://${DOMAIN}/liveRoom?id=${id ?? ""}`;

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
  const { id } = await searchParams;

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
        <RedirectHandler id={id} />
      ) : (
        <p style={{ marginTop: "1rem", opacity: 0.8 }}>
          Invalid or missing live room link.
        </p>
      )}
    </main>
  );
}
