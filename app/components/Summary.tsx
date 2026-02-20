import React from "react";
import ScoreGauge from "./ScoreGauge";
import ScoreBadge from "./ScoreBadge";

function Category({ title, score }: { title: string; score: number }) {
    const scoreColor =
        score > 70
            ? "text-green-500"
            : score > 50
              ? "text-yellow-500"
              : "text-red-500";
    return (
        <div className="resume-summary">
            <div className="category">
                <div className="flex gap-2">
                    <h3>{title}</h3>
                    <ScoreBadge score={score} />
                </div>
                <p>
                    {" "}
                    <span className={scoreColor}>{score}</span>/100
                </p>
            </div>
        </div>
    );
}

const Summary = ({ feedback }: { feedback: Feedback }) => {
    return (
        <div className="bg-white rounded-lg shadow-md w-full">
            <div className="flex items-center p-4 gap-8">
                <ScoreGauge score={feedback.overallScore} />

                <div className="flex flex-col gap-2">
                    <h2 className="text-2xl font-bold">Your Resume Score</h2>
                    <p className="text-gray-500 text-sm">
                        This score is calculated based on the variables listed
                        below.
                    </p>
                </div>
            </div>
            <div></div>
            <Category title="Tone & Style" score={70} />
            <Category title="Content" score={65} />

            <Category title="Structure" score={80} />
            <Category title="Skills" score={70} />
        </div>
    );
};

export default Summary;
