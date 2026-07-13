"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function UploadCard() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [result, setResult] = useState<any>(null);

    const handleUpload = async () => {
  if (!selectedFile) {
    alert("Please select an image first.");
    return;
  }

  const formData = new FormData();
  formData.append("file", selectedFile);

  try {
    const response = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/predict`,
  {
    method: "POST",
    body: formData,
  }
);

    const data = await response.json();

setResult(data);
  } catch (error) {
    console.error(error);
    alert("Upload failed.");
  }
};

  return (
    <section className="flex justify-center px-6 pb-20">
      <Card className="w-full max-w-3xl rounded-2xl shadow-xl">
        <CardContent className="p-8">

          <h2 className="text-2xl font-bold">
            Upload Satellite Image
          </h2>

          <p className="text-gray-500 mt-2">
            Upload a satellite or field image to analyze drought conditions.
          </p>

          <div className="mt-8 border-2 border-dashed rounded-xl p-12 text-center">

            <p className="text-gray-500">
              Drag & Drop Image Here
            </p>

            <p className="my-3 text-gray-400">
              or
            </p>

           <input
  type="file"
  accept="image/*"
  className="mb-5"
  onChange={(e) => {
    if (e.target.files) {
      setSelectedFile(e.target.files[0]);
    }
  }}
/>

{selectedFile && (
  <p className="text-green-600 mb-4">
    Selected: {selectedFile.name}
  </p>
)}

            <div>
              <Button onClick={handleUpload}>
  Analyze Image
</Button>
            </div>

          </div>

        </CardContent>
        {result && (
  <div className="mt-8 rounded-xl border bg-gray-50 p-6">

    <h3 className="text-xl font-bold mb-4">
      Prediction Result
    </h3>

    <p>
      <strong>Filename:</strong> {result.filename}
    </p>

    <p>
      <strong>Content Type:</strong> {result.content_type}
    </p>

    <p>
      <strong>Status:</strong> {result.status}
    </p>

  </div>
)}
      </Card>
    </section>
  );
}