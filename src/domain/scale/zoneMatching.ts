export function normalizeKey(value: string): string {
    return value
        .toUpperCase()
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .replace(/\s+/g, " ")
        .trim();
}

export function cleanerCanWorkZone(cleaner: { zones: string }, zone: string): boolean {
    const target = normalizeKey(zone);
    return cleaner.zones
        .split(",")
        .map(z => normalizeKey(z))
        .filter(Boolean)
        .includes(target);
}

export function extractZoneFromAccommodationName(name: string): string | null {
    const normalized = name.toUpperCase();

    const zonaMatch = normalized.match(/ZONA\s*(\d+)/);
    if (zonaMatch) {
        return `ZONA${zonaMatch[1]}`;
    }

    // Zonas identificadas por letra (ex.: "AV702 (ZonaY)"). Uma letra só, para não pegar "ZONA SUL".
    const zonaLetterMatch = normalized.match(/ZONA\s*([A-Z])(?![A-Z])/);
    if (zonaLetterMatch) {
        return `ZONA${zonaLetterMatch[1]}`;
    }

    if (normalized.includes("BARRA")) {
        return "BARRA";
    }

    return null;
}

/**
 * Zonas com faxina terceirizada pela Pineapples (dez/2026: ZonaY).
 * Imóveis nessas zonas não entram na escala de limpeza nem no planejamento do Cange.
 * Para tirar/colocar uma zona, basta mexer nesta lista; o imóvel entra na zona pelo nome na Avantio
 * (ex.: "AV702 (ZonaY)") ou pelo zone_override do PineOS.
 */
export const OUTSOURCED_CLEANING_ZONES: readonly string[] = ["ZONAY"];

export function isOutsourcedCleaningZone(zone: string | null | undefined): boolean {
    if (!zone) return false;
    const target = normalizeKey(zone).replace(/\s+/g, "");
    return OUTSOURCED_CLEANING_ZONES.some(z => normalizeKey(z).replace(/\s+/g, "") === target);
}
