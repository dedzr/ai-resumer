import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { formatSize } from "~/lib/utils";

interface FileUploaderProps {
    handleFileChange: (file: File | null) => void;
    file: File | null;
}

const FileUploader = ({ handleFileChange, file }: FileUploaderProps) => {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            const file = acceptedFiles[0] || null;
            handleFileChange?.(file);

            // Do something with the files
        },
        [handleFileChange],
    );

    const maxFileSize = 20 * 1024 * 1024; // 20MB in bytes
    const { getRootProps, getInputProps, isDragActive, fileRejections } =
        useDropzone({
            onDrop,
            multiple: false,
            maxSize: maxFileSize,
            accept: { "application/pdf": [] },
        });

    return (
        <div className="w-full gradient-border cursor-pointer">
            <div {...getRootProps()}>
                <input required {...getInputProps()} />
                <div className="space-y-6">
                    {!file && (
                        <div className="h-12 w-12 mx-auto">
                            <img src="icons/info.svg" alt="upload icon" />
                        </div>
                    )}
                    {file ? (
                        <div className="uploader-selected-file flex justify-between items-center">
                            <div className="h-12 w-12">
                                <img src="images/pdf.png" alt="pdf icon" />
                            </div>
                            <div className="gap-2">
                                <p className="text-sm  text-gray-500">
                                    {file.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                    {formatSize(file.size)}
                                </p>
                            </div>

                            <button
                                type="button"
                                className="cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation(); // don't reopen picker

                                    handleFileChange(null);
                                }}
                            >
                                <img
                                    className="size-6"
                                    src="icons/cross.svg"
                                    alt="cross icon"
                                />
                            </button>
                        </div>
                    ) : isDragActive ? (
                        <div>
                            <p className="text-gray-500">
                                <span className="font-bold">Drop Here</span>
                            </p>
                        </div>
                    ) : (
                        <div>
                            <p className="text-gray-500">
                                <span className="font-bold">
                                    Click to upload
                                </span>{" "}
                                or drag and drop
                            </p>
                            <p className="text-gray-500">PDF (max 20 MB)</p>

                            {fileRejections.length > 0 && (
                                <p className="text-red-500">
                                    You must upload a PDF file
                                </p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FileUploader;
