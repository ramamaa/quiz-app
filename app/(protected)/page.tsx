import { ArticleQuizGenerator } from "../_components/ArticleQuizGenerator";

export default function Home() {
  return (
    <div className="w-screen h-screen">
      <div className="flex justify-center">
        <ArticleQuizGenerator />
      </div>
    </div>
  );
}
