import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata = {};

export default async function SeminarCohortInformationPage({
    params,
}: {
    params: Promise<{
        courseSlug: string;
        seminarCohortYear: string;
    }>;
}) {
    const { seminarCohortYear, courseSlug } = await params;
    const missingParams = !seminarCohortYear || !courseSlug;

    if (missingParams) {
        return redirect(`/?error=??`);
    }

    return null;
}
