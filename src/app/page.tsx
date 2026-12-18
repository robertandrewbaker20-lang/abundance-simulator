import { Simulator } from "@/components/Simulator";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const initialParams: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(raw)) {
    initialParams[key] = Array.isArray(value) ? value[0] : value;
  }
  return <Simulator initialParams={initialParams} />;
}
