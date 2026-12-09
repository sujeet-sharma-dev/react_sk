import { notFound } from "next/navigation";
import App from "@/src/components/App";
import { isTrackId } from "@/src/lib/tracks";

export default async function CoursePage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  if (!isTrackId(track)) notFound();
  return <App initialTrack={track} />;
}
