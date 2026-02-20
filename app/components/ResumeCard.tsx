import { Link } from "react-router";
import ScoreCircle from "./ScoreCircle";

import { usePuterStore } from "~/lib/puter";
import { useQuery } from "@tanstack/react-query";

async function getResume(fs: any, imagePath: string) {
    const blob = await fs.read(imagePath);

    if (!blob) return;

    const resume = URL.createObjectURL(blob);

    return resume;
}

const ResumeCard = ({ resume }: { resume: Resume }) => {
    const { fs } = usePuterStore();
    const { companyName, jobTitle, imagePath, resumePath, id, feedback } =
        resume;

    console.log(resume);
    const { data: resumeUrl, isLoading } = useQuery({
        queryKey: [`${id}-resume`],
        queryFn: () => {
            return getResume(fs, imagePath);
        },
        staleTime: Infinity,
    });

    return (
        <Link
            to={`/resume/${id}`}
            className="resume-card animate-in fade-in duration-1000"
        >
            <div className="resume-card-header">
                <div>
                    <h2 className="text-black! font-bold wrap-break-word">
                        {companyName}
                    </h2>
                    <h3 className="text-lg wrap-break-word text-gray-500">
                        {jobTitle}
                    </h3>
                </div>
                <div className="shrink-0">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>
            {isLoading ? (
                <img src="images/resume-scan-2.gif" alt="Loading icon" />
            ) : (
                <div className="gradient-border animate-in fade-in duration-1000">
                    <div className="w-full h-full">
                        <img
                            className="w-full h-87.5  object-cover rounded-2xl max-sm:h-50"
                            src={resumeUrl}
                            alt="resume"
                        />
                    </div>
                </div>
            )}
        </Link>
    );
};

export default ResumeCard;
