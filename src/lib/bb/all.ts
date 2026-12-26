/**
 * Build-time entry that imports every beautiful-backgrounds component.
 * Compiled to `dist/register.js` (see scripts/build-bb.sh) — the app only
 * ever loads the prebuilt bundle, because Turbopack's class-field transform
 * breaks Lit's @property decorators while the prebuilt bundle compiles them
 * with legacy semantics.
 */
import "@/lib/bb/components/ambientRibbon";
import "@/lib/bb/components/contourFlow";
import "@/lib/bb/components/digitalGlitch";
import "@/lib/bb/components/digitalRain";
import "@/lib/bb/components/driftingOrbs";
import "@/lib/bb/components/fluidMorph";
import "@/lib/bb/components/glowSwirl";
import "@/lib/bb/components/gradientSlats";
import "@/lib/bb/components/hexagonWave";
import "@/lib/bb/components/lightShafts";
import "@/lib/bb/components/liquidLines";
import "@/lib/bb/components/neonRails";
import "@/lib/bb/components/silkWaves";
import "@/lib/bb/components/smokeRing";
import "@/lib/bb/components/starTrail";
