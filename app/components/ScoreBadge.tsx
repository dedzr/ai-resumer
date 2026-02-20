import React from "react";

const ScoreBadge = ({ score }: { score: number }) => {
    const badgeText = score > 70 ? "Strong" : score > 50 ? "Good Start" : "Bad";
    const badgeColor =
        score > 70
            ? "bg-green-200"
            : score > 50
              ? "bg-yellow-200"
              : "bg-red-200";

    return (
        <div className={`px-3 py-1 rounded-full ${badgeColor}`}>
            <p className="text-sm font-medium">{badgeText}</p>
        </div>
    );
};

export default ScoreBadge;
