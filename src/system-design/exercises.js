import packets from './candidatePackets.json';
import { paymentsKit } from './kits/payments';
import { gatewayKit } from './kits/gateway';
import { agentToolsKit } from './kits/agentTools';
import { agentRunsKit } from './kits/agentRuns';

const kits = {
  'payments-confirmed-orders-pending': paymentsKit,
  'model-gateway-fallback-streaming': gatewayKit,
  'agent-tools-sensitive-data': agentToolsKit,
  'agent-runs-outlive-budget': agentRunsKit,
};

export const exercises = packets.map((packet, index) => {
  const kit = kits[packet.slug];
  if (!kit) {
    throw new Error(`Missing kit for ${packet.slug}`);
  }
  return {
    ...packet,
    ...kit,
    index,
    number: String(index + 1).padStart(2, '0'),
    pdfHref: `/pdfs/${packet.slug}.pdf`,
  };
});

export const exercisesBySlug = Object.fromEntries(exercises.map((exercise) => [exercise.slug, exercise]));
