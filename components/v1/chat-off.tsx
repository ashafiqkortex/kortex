// Stands in for components/v1/chat-launcher.tsx while the site chat is switched off (CHAT_ENABLED "off" in
// wrangler.jsonc): next.config.ts points the launcher's import here at build, so the pages carry no chat
// code, styles or requests at all.
export function ChatLauncher() {
  return null;
}
