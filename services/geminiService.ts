
import { MenuItem } from "../types";

const API_BASE = "/api";

export const translateMenuImage = async (
  base64Image: string,
  mimeType?: string
): Promise<MenuItem[]> => {
  try {
    const response = await fetch(`${API_BASE}/translate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ base64Image, mimeType }),
    });

    if (!response.ok) {
      console.error("Translate failed", await response.text());
      return [];
    }

    const data = await response.json();
    if (!Array.isArray(data)) return [];
    const now = Date.now();
    return data.map((item: any, index: number) => ({
      ...item,
      id: item?.id ?? `item-${now}-${index}`,
    }));
  } catch (e) {
    console.error("Translate request failed", e);
    return [];
  }
};

export const generateSpeech = async (text: string): Promise<Uint8Array | null> => {
  try {
    const response = await fetch(`${API_BASE}/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      console.error("TTS failed", await response.text());
      return null;
    }

    const buffer = await response.arrayBuffer();
    return new Uint8Array(buffer);
  } catch (e) {
    console.error("TTS request failed", e);
    return null;
  }
};
