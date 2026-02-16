import { useState } from "react";
import { resume } from "react-dom/server";
import FileUploader from "~/components/FileUploader";
import NavBar from "~/components/NavBar";
import { convertPdfToImage } from "~/lib/pdf2img";
import { usePuterStore } from "~/lib/puter";
import { generateUUID } from "~/lib/utils";
import { prepareInstructions } from "../../constants";

export const meta = () => {
    return [
        { title: "Resumer | Upload" },
        { name: "description", content: "Upload your resume" },
    ];
};

const Upload = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState("");

    const { fs, kv, ai } = usePuterStore();

    function handleFileChange(file: File | null) {
        setFile(file);
    }

    async function handleAnalyze({
        companyName,
        jobTitle,
        jobDescription,
    }: {
        companyName: string;
        jobTitle: string;
        jobDescription: string;
        file: File;
    }) {
        setIsProcessing(true);
        setStatusText("Processing your resume...");

        if (!file) return;

        const fileUpload = await fs.upload([file!]);

        if (!fileUpload) {
            setStatusText("Failed to upload resume. Please try again.");
            return;
        }

        setStatusText("Converting to Image...");

        const imageFile = await convertPdfToImage(file);

        if (!imageFile) {
            setStatusText(
                "Failed to convert resume to image. Please try again.",
            );
            return;
        }

        setStatusText("Uploading the image..");

        const imageUpload = await fs.upload([imageFile.file!]);

        if (!imageUpload) {
            setStatusText("Failed to upload image. Please try again.");
            return;
        }

        setStatusText("Preparing data...");

        const uuid = generateUUID();

        const data = {
            id: uuid,
            companyName,
            jobTitle,
            jobDescription,
            resumePath: fileUpload.path,
            imagePath: imageUpload.path,
            feedback: "",
        };

        await kv.set(`resume:${uuid}`, JSON.stringify(data));

        setStatusText("Analyzing...");

        const feedback = await ai.feedback(
            fileUpload.path,
            prepareInstructions({ jobTitle, jobDescription }),
        );

        if (!feedback) {
            setStatusText("Failed to analyze resume. Please try again.");
            return;
        }

        const feedbackText =
            typeof feedback.message.content === "string"
                ? feedback.message.content
                : feedback.message.content[0].text;
        data.feedback = JSON.parse(feedbackText);

        await kv.set(`resume:${uuid}`, JSON.stringify(data));

        setStatusText("Analysis Complete");
    }

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        const form = e.target.closest("form");
        if (!form) return;

        const formData = new FormData(form);

        const company_name = formData.get("company-name") as string;
        const job_title = formData.get("job-title") as string;
        const job_description = formData.get("job-description") as string;

        if (!file) return;

        handleAnalyze({
            companyName: company_name,
            jobTitle: job_title,
            jobDescription: job_description,
            file,
        });
    }
    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover bg-no-repeat">
            <NavBar />
            <section className="main-section">
                <div className="page-heading">
                    <h1>Smart Feedback for your dream job</h1>
                    {isProcessing ? (
                        <>
                            <h2>{statusText}</h2>
                            <img
                                src="images/resume-scan.gif"
                                alt="resume scanning"
                                className="w-full"
                            />
                        </>
                    ) : (
                        <h2>
                            Review your submissions and check AI-powered
                            feedback.
                        </h2>
                    )}

                    {!isProcessing && (
                        <form
                            onSubmit={handleSubmit}
                            id="upload-form"
                            className="flex flex-col gap-4 mt-8 px-8"
                        >
                            <div className="form-div">
                                <label htmlFor="company-name">
                                    Company Name
                                </label>
                                <input
                                    required
                                    type="text"
                                    name="company-name"
                                    placeholder="Company Name"
                                    id="company-name"
                                />
                            </div>
                            <div className="form-div">
                                <label htmlFor="job-title">Job Title</label>
                                <input
                                    required
                                    type="text"
                                    name="job-title"
                                    placeholder="Job Title"
                                    id="job-title"
                                />
                            </div>
                            <div className="form-div">
                                <label htmlFor="job-description">
                                    Job Description
                                </label>
                                <textarea
                                    required
                                    rows={5}
                                    name="job-description"
                                    placeholder="Job Description"
                                    id="job-description"
                                />
                            </div>

                            <div className="form-div">
                                <label htmlFor="uploader">Upload Resume</label>
                                <FileUploader
                                    file={file || null}
                                    handleFileChange={handleFileChange}
                                />
                            </div>

                            <button className="primary-button" type="submit">
                                Analyze Resume
                            </button>
                        </form>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Upload;
