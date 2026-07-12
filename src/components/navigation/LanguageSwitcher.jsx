"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

import { Globe } from "lucide-react";


import { useLanguage } from "@/context/LanguageContext";
import { languages } from "@/lib/languages";

export default function LanguageSwitcher() {
  const {
    language,
    setLanguage,
  } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Globe className="mr-2 h-4 w-4" />

          {language.flag} {language.native}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">

        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang)}
          >
            <span className="mr-2">
              {lang.flag}
            </span>

            {lang.native}

            {language.code === lang.code && (
              <span className="ml-auto">
                ✓
              </span>
            )}
          </DropdownMenuItem>
        ))}

      </DropdownMenuContent>
    </DropdownMenu>
  );
}