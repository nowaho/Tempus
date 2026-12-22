export interface McpPreferenceLabel {
  title: string;
  description: string;
}
export type McpPreferenceText = Record<string, McpPreferenceLabel>;

export const mcpPreferenceText: McpPreferenceText = {
  backgroundMcp: {
    title: "Background MCP",
    description: "Keep the application running in the background when all windows are closed so local AI agents can interact via MCP.",
  },
};
