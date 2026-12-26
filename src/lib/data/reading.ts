import type { ReadingPassage } from "@/lib/types";
import { readingN5A } from "./reading-n5-a";
import { readingN5B } from "./reading-n5-b";
import { readingN5C } from "./reading-n5-c";
import { readingN5D } from "./reading-n5-d";
import { readingN5E } from "./reading-n5-e";
import { readingN5F } from "./reading-n5-f";
import { readingN5G } from "./reading-n5-g";
import { readingN5H } from "./reading-n5-h";
import { readingN5I } from "./reading-n5-i";
import { readingN5J } from "./reading-n5-j";
import { readingN4A } from "./reading-n4-a";
import { readingN4B } from "./reading-n4-b";
import { readingN4C } from "./reading-n4-c";
import { readingN4D } from "./reading-n4-d";
import { readingN4E } from "./reading-n4-e";
import { readingN4F } from "./reading-n4-f";
import { readingN4G } from "./reading-n4-g";
import { readingN4H } from "./reading-n4-h";
import { readingN4I } from "./reading-n4-i";
import { readingN4J } from "./reading-n4-j";
import { readingN3A } from "./reading-n3-a";
import { readingN3B } from "./reading-n3-b";
import { readingN3C } from "./reading-n3-c";
import { readingN3D } from "./reading-n3-d";
import { readingN3E } from "./reading-n3-e";
import { readingN3F } from "./reading-n3-f";
import { readingN3G } from "./reading-n3-g";
import { readingN3H } from "./reading-n3-h";
import { readingN3I } from "./reading-n3-i";
import { readingN3J } from "./reading-n3-j";
import { readingN2A } from "./reading-n2-a";
import { readingN2B } from "./reading-n2-b";
import { readingN2C } from "./reading-n2-c";
import { readingN2D } from "./reading-n2-d";
import { readingN2E } from "./reading-n2-e";
import { readingN2F } from "./reading-n2-f";
import { readingN2G } from "./reading-n2-g";
import { readingN2H } from "./reading-n2-h";
import { readingN2I } from "./reading-n2-i";
import { readingN2J } from "./reading-n2-j";
import { readingN1A } from "./reading-n1-a";
import { readingN1B } from "./reading-n1-b";
import { readingN1C } from "./reading-n1-c";
import { readingN1D } from "./reading-n1-d";
import { readingN1E } from "./reading-n1-e";
import { readingN1F } from "./reading-n1-f";
import { readingN1G } from "./reading-n1-g";
import { readingN1H } from "./reading-n1-h";
import { readingN1I } from "./reading-n1-i";
import { readingN1J } from "./reading-n1-j";

// 500 reading passages: 100 N5 + 100 N4 + 100 N3 + 100 N2 + 100 N1
export const readingData: ReadingPassage[] = [
  ...readingN5A, ...readingN5B, ...readingN5C, ...readingN5D, ...readingN5E,
  ...readingN5F, ...readingN5G, ...readingN5H, ...readingN5I, ...readingN5J,
  ...readingN4A, ...readingN4B, ...readingN4C, ...readingN4D, ...readingN4E,
  ...readingN4F, ...readingN4G, ...readingN4H, ...readingN4I, ...readingN4J,
  ...readingN3A, ...readingN3B, ...readingN3C, ...readingN3D, ...readingN3E,
  ...readingN3F, ...readingN3G, ...readingN3H, ...readingN3I, ...readingN3J,
  ...readingN2A, ...readingN2B, ...readingN2C, ...readingN2D, ...readingN2E,
  ...readingN2F, ...readingN2G, ...readingN2H, ...readingN2I, ...readingN2J,
  ...readingN1A, ...readingN1B, ...readingN1C, ...readingN1D, ...readingN1E,
  ...readingN1F, ...readingN1G, ...readingN1H, ...readingN1I, ...readingN1J,
];
