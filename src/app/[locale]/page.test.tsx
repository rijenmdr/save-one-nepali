import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getDictionary } from "@/i18n";
import LocalePage from "./page";

describe("LocalePage", () => {
  it("renders the English landing content with a disabled Play Now button", async () => {
    const dictionary = getDictionary("en");
    const page = await LocalePage({ params: Promise.resolve({ locale: "en" }) });

    render(page);

    expect(screen.getByRole("heading", { name: dictionary.title })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: dictionary.playNow })).toBeDisabled();
    expect(screen.getByRole("link", { name: dictionary.languageSwitch })).toHaveAttribute(
      "href",
      "/ne",
    );
  });
});
