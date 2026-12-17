import fs from "node:fs";
import path from "node:path";
import { ENERGIES, EnergyId } from "@/lib/energy-data";
import { MateriClient } from "@/components/MateriClient";

const AUDIO_EXTENSIONS = [".mp4", ".mp3", ".m4a", ".wav", ".ogg", ".aac", ".webm"];

function discoverAudioFiles(): Partial<Record<EnergyId, string>> {
  const audioDir = path.join(process.cwd(), "public", "audio");
  const result: Partial<Record<EnergyId, string>> = {};

  try {
    const files = fs.readdirSync(audioDir);
    for (const energy of ENERGIES) {
      const prefix = `energi-${energy.id}`;
      const match = AUDIO_EXTENSIONS.map((ext) => `${prefix}${ext}`).find((name) =>
        files.includes(name)
      );
      if (match) {
        result[energy.id] = `/audio/${encodeURIComponent(match)}`;
      }
    }
  } catch {
    // Folder public/audio may not exist yet; fallback to energy.audio / speech synthesis
  }

  return result;
}

export default function MateriPage() {
  const audioMap = discoverAudioFiles();
  return <MateriClient audioMap={audioMap} />;
}
