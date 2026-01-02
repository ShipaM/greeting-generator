import type { FC } from "react";

export const AppTitle: FC = () => {
  return (
    <div className="mb-10 sm:mb-16">
      <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
        Create <span className="text-purple-600">unique</span>
        <br className="hidden sm:block" /> congratulations
      </h2>
      <p className="text-gray-500 text-lg max-w-2xl">
        Choose a holiday, enter a name, and let the magic begin! Our AI will create a personalized wish in seconds.
      </p>
    </div>
  );
};
