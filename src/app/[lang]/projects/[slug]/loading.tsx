import { ProjectDetailSkeleton } from "@/components/skeletons/PageSkeletons";
import { getI18n } from "@/i18n/server";

export default async function Loading() {
  const { t } = await getI18n();
  return <ProjectDetailSkeleton label={`${t.common.loading}…`} />;
}
