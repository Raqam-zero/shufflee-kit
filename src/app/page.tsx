import { ShuffleEditorApp } from "@/components/ShuffleEditorApp";
import { getInitialEditorSnapshot } from "@/lib/serverInitialState";

export default async function HomePage() {
  const initialSnapshot = await getInitialEditorSnapshot();
  return <ShuffleEditorApp initialSnapshot={initialSnapshot} />;
}
