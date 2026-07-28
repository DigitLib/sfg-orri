import { useI18n } from "@/lib/i18n";

const BASE_URL = (import.meta.env.BASE_URL || "/sfg-orri").replace(/\/$/, "");

export function Footer() {
  const { lang } = useI18n();

  return (
    <footer className="border-t border-border bg-card/40 mt-12 py-8 px-4 sm:px-8 print:hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-6">
        <div className="bg-white p-3 sm:p-4 rounded-xl border border-border/80 shadow-xs max-w-full overflow-hidden">
          <img
            src={`${BASE_URL}/footer.png`}
            alt="Project Funding & Partners"
            className="max-h-24 sm:max-h-28 w-auto object-contain mx-auto"
          />
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
          {lang === "en" ? (
            <>
              This project has received funding as the subgrant of the{" "}
              <a
                href="https://reinforcing.eu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-medium underline underline-offset-2 hover:text-blue-800"
              >
                Reinforcing
              </a>{" "}
              project, from the European Research Executive Agency (REA), under grant agreement number 101094435.
            </>
          ) : (
            <>
              Ovaj projekat je dobio finansiranje kao podgrant projekta{" "}
              <a
                href="https://reinforcing.eu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-medium underline underline-offset-2 hover:text-blue-800"
              >
                Reinforcing
              </a>
              , od Evropske izvršne agencije za istraživanje (REA), na osnovu ugovora o grantu broj 101094435.
            </>
          )}
        </p>
      </div>
    </footer>
  );
}
