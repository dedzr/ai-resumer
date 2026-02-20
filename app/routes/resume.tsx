import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ATS from "~/components/ATS";
import Details from "~/components/Details";
import Summary from "~/components/Summary";
import { usePuterStore } from "~/lib/puter";

export const meta = () => [
    { title: "Resumind | Review " },
    { name: "description", content: "Detailed overview of your resume" },
];

async function loadResume(kv: any, fs: any, id: string) {
    const resume = await kv.get(`resume:${id}`);

    if (!resume) throw new Error("Resume not found");

    const data = JSON.parse(resume);

    const resumeBlob = await fs.read(data.resumePath);

    if (!resumeBlob) throw new Error("Resume not found");

    const pdfBlob = new Blob([resumeBlob], { type: "application/pdf" });
    const resumeUrl = URL.createObjectURL(pdfBlob);

    const imageBlob = await fs.read(data.imagePath);

    if (!imageBlob) throw new Error("Resume not found");
    const imageUrl = URL.createObjectURL(imageBlob);

    const feedback: Feedback = data.feedback;

    return { imageUrl, resumeUrl, feedback };
}

const Resume = () => {
    const { id } = useParams();

    if (!id) return;

    const { auth, kv, fs } = usePuterStore();

    const navigator = useNavigate();

    const { data, isLoading, error } = useQuery({
        queryKey: [id],
        queryFn: () => {
            return loadResume(kv, fs, id);
        },
        staleTime: Infinity,
    });

    useEffect(() => {
        if (!auth.isAuthenticated) {
            navigator(`/auth?next=/resume/${id}`);
        }
    }, [auth.isAuthenticated]);

    if (error) return <div>errr</div>;

    return (
        <main className="pt-0!">
            <nav className="resume-nav">
                <Link to="/" className="back-button">
                    <img src="/icons/back.svg" alt="back button" />
                    <span>Back to Homepage</span>
                </Link>
            </nav>
            <div className="flex flex-row w-full max-lg:flex-col-reverse">
                <section className="feedback-section bg-[url('/images/bg-small.svg') bg-cover h-screen sticky top-0 items-center justify-center">
                    {!isLoading && data?.imageUrl && data?.resumeUrl && (
                        <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-wxl:h-fit w-fit">
                            <a
                                href={data?.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src={data?.imageUrl}
                                    className="w-full h-full object-contain rounded-2xl"
                                    title="resume"
                                />
                            </a>
                        </div>
                    )}
                </section>
                <section className="feedback-section">
                    <h2 className="text-4xl text-black! font-bold">
                        Resume Review
                    </h2>
                    {!isLoading && data?.feedback ? (
                        <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
                            <Summary feedback={data?.feedback} />
                            <ATS
                                score={data?.feedback.ATS.score || 0}
                                suggestions={data?.feedback.ATS.tips || []}
                            />
                            <Details feedback={data?.feedback} />
                        </div>
                    ) : (
                        <img
                            src="/images/resume-scan-2.gif"
                            className="w-full"
                        />
                    )}
                </section>
            </div>
        </main>
    );
};

export default Resume;
