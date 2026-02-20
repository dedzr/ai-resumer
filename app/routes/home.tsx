import NavBar from "~/components/NavBar";
import type { Route } from "./+types/home";
// import { resumes } from "../../constants";
import ResumeCard from "~/components/ResumeCard";
import { useEffect, useState } from "react";
import { usePuterStore } from "~/lib/puter";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Resumer" },
        { name: "description", content: "AI Resume Analyzer" },
    ];
}

async function getResumes(kv: any) {
    const resumes = (await kv.list("resume:*", true)) as KVItem[];

    const parsedResumes = resumes?.map((resume) => {
        return JSON.parse(resume.value) as Resume;
    });

    console.log("loding..");

    return parsedResumes;
}

export default function Home() {
    const { auth, kv } = usePuterStore();
    const navigator = useNavigate();

    const { data: resumes, isLoading } = useQuery<Resume[]>({
        queryKey: ["resumes"],
        queryFn: () => {
            return getResumes(kv);
        },
        staleTime: Infinity,
    });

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

                    {!isLoading && resumes?.length === 0 ? (
                        <>
                            <h2>
                                No Resumes found. Upload a resume to get
                                started.
                            </h2>
                            <Link className="primary-button w-fit" to="/upload">
                                Upload Resume
                            </Link>
                        </>
                    ) : (
                        <h2>
                            Review your submissions and check AI-powered
                            feedback.
                        </h2>
                    )}

                    {isLoading && (
                        <img
                            src="images/resume-scan-2.gif"
                            alt="loading image"
                        />
                    )}
                </div>
                {!isLoading && resumes!.length > 0 && (
                    <div className="resumes-section">
                        {resumes!.map((resume) => {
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
