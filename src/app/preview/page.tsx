import { PreviewClient } from "@/components/preview/PreviewClient";
import { getInitialEditorSnapshot } from "@/lib/serverInitialState";

export default async function PreviewPage() {
  const initialSnapshot = await getInitialEditorSnapshot();
  return <PreviewClient initialSnapshot={initialSnapshot} />;
}
