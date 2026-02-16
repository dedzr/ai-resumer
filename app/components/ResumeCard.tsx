import { Link } from "react-router";
import ScoreCircle from "./ScoreCircle";

const ResumeCard = ({ resume }: { resume: Resume }) => {
    const { companyName, jobTitle, imagePath, resumePath, id, feedback } =
        resume;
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
            <div className="gradient-border animate-in fade-in duration-1000">
                <div className="w-full h-full">
                    <img
                        className="w-full h-[350px]  object-cover rounded-2xl max-sm:h-[200px]"
                        src={imagePath}
                        alt="resume"
                    />
                </div>
            </div>
        </Link>
    );
};

export default ResumeCard;
