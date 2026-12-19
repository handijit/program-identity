import { describe, expect, test } from "vitest";

import { displayName, programId } from "../../lib/index";

describe("names: display name and program id", () => {
  test.each([
    ["Oto Servis Takip Programı", "Han Dijit Oto Servis", "oto-servis"],
    [
      "Beyaz Eşya Servis Takip Programı",
      "Han Dijit Beyaz Eşya Servis",
      "beyaz-esya-servis",
    ],
    [
      "  Lastik   Oteli takip PROGRAMI ",
      "Han Dijit Lastik Oteli",
      "lastik-oteli",
    ],
    ["Ön Muhasebe Yazılımı", "Han Dijit Ön Muhasebe", "on-muhasebe"],
    ["İnşaat Şantiye Sistemi", "Han Dijit İnşaat Şantiye", "insaat-santiye"],
    [
      "Tadilat ve Dekorasyon Takip Programı",
      "Han Dijit Tadilat ve Dekorasyon",
      "tadilat-ve-dekorasyon",
    ],
    ["Müşteri Takip CRM Yazılımı", "Han Dijit Müşteri", "musteri"],
    ["CRM Yazılımı", "Han Dijit CRM", "crm"],
    ["Han Dijit Oto Servis", "Han Dijit Oto Servis", "oto-servis"],
    ["han dijit Klima Servis", "Han Dijit Klima Servis", "klima-servis"],
    ["Han", "Han Dijit Han", "han"],
    [
      "Ağaç Işık Ürün Çiçek Görüş",
      "Han Dijit Ağaç Işık Ürün Çiçek Görüş",
      "agac-isik-urun-cicek-gorus",
    ],
  ])("%s → %s, %s", (name, display, id) => {
    expect(displayName(name)).toBe(display);
    expect(programId(name)).toBe(id);
  });

  test.each([
    "",
    "   ",
    "Takip Programı",
    "Han Dijit",
    42 as unknown as string,
  ])("refuses %j", (name) => {
    expect(() => programId(name)).toThrow(
      expect.objectContaining({ code: "INVALID_NAME" })
    );
  });
});
