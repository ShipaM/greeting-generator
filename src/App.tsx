import { useState } from "react";
import { Occasion, Tone, type LanguageType, type OccasionType, type ToneType } from "./constants/constants";
import { generateGreeting, generateGreetingImage } from "./services/geminiService";
import { AppTitle, ExtraDetailsSection, GenerateButton, Header, OccasionButton, UserDetailsSection } from "./components";
import { Cake, Snowflake, Sparkles } from "lucide-react";
import { ResultSection } from "./components/ResultSection";

function App() {
  const [occasion, setOccasion] = useState<OccasionType>(Occasion.Birthday);
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [interests, setInterests] = useState<string>("");
  const [tone, setTone] = useState<ToneType>(Tone.friendly);
  const [language, setLanguage] = useState<LanguageType>("Русский");

  const [generatedText, setGeneratedText] = useState<string>("");
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isImageEnabled, setIsImageEnabled] = useState<boolean>(false);

  const handleGenerate = async (): Promise<void> => {
    if (!name.trim()) {
      setError("Please enter the recipient's name");
      return;
    }

    setError(null);
    setLoading(true);
    setGeneratedText("");
    setGeneratedImageUrl(null);

    try {
      const tasks: Promise<any>[] = [generateGreeting(occasion, name, age, interests, tone, language)];

      if (isImageEnabled) {
        tasks.push(generateGreetingImage(occasion, tone, interests));
      }

      const results = await Promise.all(tasks);

      const textResult = results[0];
      setGeneratedText(textResult);

      if (isImageEnabled && results[1]) {
        setGeneratedImageUrl(results[1]);
      }
    } catch (err: any) {
      setError(err.message || "An error has occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF5FF]">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <AppTitle />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5 sm:space-y-10 space-y-8">
              <section className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-gray-900 text-white text-xs">
                      1
                    </span>
                    Choose holiday
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <OccasionButton
                    label={Occasion.Birthday}
                    icon={Cake}
                    selected={occasion === Occasion.Birthday}
                    onClick={() => setOccasion(Occasion.Birthday)}
                  />
                  <OccasionButton
                    label={Occasion.NewYear}
                    icon={Snowflake}
                    selected={occasion === Occasion.NewYear}
                    onClick={() => setOccasion(Occasion.NewYear)}
                  />
                </div>
              </section>
              <UserDetailsSection
                name={name}
                age={age}
                error={error}
                setName={setName}
                interests={interests}
                setAge={setAge}
                setError={setError}
                setInterests={setInterests}
              />

              <ExtraDetailsSection
                error={error}
                language={language}
                selectedTone={tone}
                isImageEnabled={isImageEnabled}
                setTone={setTone}
                setLanguage={setLanguage}
                setIsImageEnabled={setIsImageEnabled}
              />

              <GenerateButton isLoading={loading} onClick={handleGenerate}>
                <Sparkles className={`w-5 h-5 ${loading ? "animate-spin" : "group-hover:animate-pulse"}`} />
                {loading ? "Generating..." : "Generate"}
              </GenerateButton>
            </div>
            <div className="lg:col-span-7 h-full">
              <ResultSection content={generatedText} isLoading={loading} imageUrl={generatedImageUrl} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
