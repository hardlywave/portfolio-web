import ModuleTransition from "@/components/cyberpunk/ModuleTransition";
import HeroModule from "@/components/cyberpunk/modules/HeroModule";

export default function HeroPage() {
  return (
    <ModuleTransition>
      <HeroModule />
    </ModuleTransition>
  );
}
