"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export const ArticleQuizGenerator = () => {
  const [input, setInput] = useState<string>("");
  const [response, setResponse] = useState<string>("");
  console.log({ input });

  const onSendPromt = async () => {
    const response = await fetch("/api/gemini-ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: input }),
    });
    const data = await response.json();
    if (data) {
      setResponse(data.message);
    }
  };
  return (
    <div className="mt-12 flex flex-col bg-white p-7 w-214 gap-5">
      <div>
        <div className="font-semibold text-2xl leading-8">
          Article Quiz Generator
        </div>
        <div className="text-base text-gray-600 leading-[120%]">
          Paste your article below to generate a summarize and quiz question.
          Your articles will saved in the <br /> sidebar for future reference.
        </div>
      </div>
      <div>
        <div>Article title</div>
        <Input />
      </div>

      <div>
        <div>Article content</div>
        <Textarea
          className="h-30"
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
      </div>
      <div className="flex justify-end">
        <Button onClick={onSendPromt}>Generate summary</Button>
      </div>
    </div>
  );
};
