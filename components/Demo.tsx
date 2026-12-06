import { demo } from "@/content/site";
import { AgentDemo } from "./AgentDemo";
import { Section } from "./Section";

export function Demo() {
  return (
    <Section id="demo" index="02" label="Interactive demo" title={demo.title} intro={demo.intro}>
      <div className="reveal">
        <AgentDemo scenarios={demo.scenarios} />
        <p className="mt-5 font-mono text-xs text-faint">{demo.disclaimer}</p>
      </div>
    </Section>
  );
}
