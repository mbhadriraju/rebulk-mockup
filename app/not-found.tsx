import { Action, PageIntro } from "./components/ui";

export default function NotFound() {
  return <PageIntro title="Page not found" description="The link may have changed. Use the platform or directory links to find what you need.">
    <Action href="/">Back to Rebulk</Action><Action href="/transload-facilities" secondary>Find a transload facility</Action>
  </PageIntro>;
}
