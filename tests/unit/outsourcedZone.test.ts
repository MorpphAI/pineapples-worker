import { describe, expect, it } from "vitest";
import { extractZoneFromAccommodationName, isOutsourcedCleaningZone } from "../../src/domain/scale/zoneMatching";

describe("zona terceirizada", () => {
  it("lê a zona por letra no nome da Avantio", () => {
    expect(extractZoneFromAccommodationName("AV702 (ZonaY)")).toBe("ZONAY");
    expect(extractZoneFromAccommodationName("BPremium T1 1208.4 (ZonaY)")).toBe("ZONAY");
    expect(extractZoneFromAccommodationName("LC201B (Zona Y)")).toBe("ZONAY");
  });

  it("não muda as zonas que já existiam", () => {
    expect(extractZoneFromAccommodationName("AV702 (Zona1)")).toBe("ZONA1");
    expect(extractZoneFromAccommodationName("XX10 (Zona 54)")).toBe("ZONA54");
    expect(extractZoneFromAccommodationName("BPremium T1 1204.4 (Barra)")).toBe("BARRA");
    expect(extractZoneFromAccommodationName("XX10 Zona Sul")).toBeNull();
    expect(extractZoneFromAccommodationName("ZV101 (25%)")).toBeNull();
  });

  it("só a ZonaY é terceirizada", () => {
    expect(isOutsourcedCleaningZone("ZONAY")).toBe(true);
    expect(isOutsourcedCleaningZone("Zona Y")).toBe(true);
    expect(isOutsourcedCleaningZone("ZONA1")).toBe(false);
    expect(isOutsourcedCleaningZone(null)).toBe(false);
  });
});
