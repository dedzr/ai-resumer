import NavBar from "~/components/NavBar";
import type { Route } from "./+types/home";
import { resumes } from "../../constants";
import ResumeCard from "~/components/ResumeCard";
import { useEffect } from "react";
import { usePuterStore } from "~/lib/puter";
import { useNavigate } from "react-router";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Resumer" },
        { name: "description", content: "AI Resume Analyzer" },
    ];
}

export default function Home() {
    const { auth } = usePuterStore();
    const navigator = useNavigate();

    useEffect(() => {
        if (!auth.isAuthenticated) {
            navigator("/auth?next=/");
        }
    }, [auth.isAuthenticated]);
    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover">
            <NavBar />
            <section className="main-section">
                <div className="page-heading">
                    <h1>Track Your Application & Resume Ratings</h1>
                    <h2>
                        Review your submissions and check AI-powered feedback.
                    </h2>
                </div>
                {resumes.length > 0 && (
                    <div className="resumes-section">
                        {resumes.map((resume) => {
                            return (
                                <ResumeCard key={resume.id} resume={resume} />
                            );
                        })}
                    </div>
                )}
            </section>
        </main>
    );
}
