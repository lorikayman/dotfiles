// aliases /sessions to /switch-session from npm:pi-session-switch

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const ALIAS = "sessions";
const TARGET = "/switch-session";

export default function (pi: ExtensionAPI) {
  pi.registerCommand(ALIAS, {
    description: `Alias for ${TARGET}`,
    handler: async () => {
      await pi.sendUserMessage(TARGET, { expandPromptTemplates: true });
    },
  });
}
