import { TopBar } from './components/TopBar';
import { VerdictHero } from './components/VerdictHero';
import { SoloStat } from './components/SoloStat';
import { SectionTitle } from './components/SectionTitle';
import { HighlightStack } from './components/HighlightStack';
import { DataAccordion } from './components/DataAccordion';
import { AgentBar } from './components/AgentBar';
import { AgentResponse } from './components/AgentResponse';
import { highlights } from './data/highlights';
import { reflections } from './data/reflections';
import { useAgent } from './hooks/useAgent';

export default function App() {
  const agent = useAgent();

  return (
    <>
      <TopBar />
      <div className="page">
        <VerdictHero />
        <SoloStat />
        <SectionTitle
          title="Ce que les données révèlent"
          intro="4 observations classées par urgence — cliquez pour voir le détail."
          className="fade d3"
        />
        <div className="fade d3">
          <HighlightStack items={highlights} />
        </div>
        <SectionTitle title="3 réflexions à explorer" className="fade d4" />
        <div className="fade d4">
          <HighlightStack items={reflections} isReflection />
        </div>
        <DataAccordion />
        <div className="footer-space" />
      </div>
      <AgentResponse
        isVisible={agent.isVisible}
        isLoading={agent.isLoading}
        responseHtml={agent.responseHtml}
        onClose={agent.close}
      />
      <AgentBar onAsk={agent.ask} />
    </>
  );
}
