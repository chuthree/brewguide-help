import { ViewTransition, type ReactNode } from 'react';
import { HomeScrollRestoration } from './HomeNavigation';

type HelpPageProps = {
  children: ReactNode;
  className: string;
  isHome?: boolean;
};

export function HelpPage({ children, className, isHome }: HelpPageProps) {
  const motion = isHome ? 'help-index' : 'help-page';
  return (
    <ViewTransition default="none" enter={motion} exit={motion}>
      <main className={className}>
        {isHome && <HomeScrollRestoration />}
        {children}
      </main>
    </ViewTransition>
  );
}

// Only the matching label moves. The link's hit area and hover state stay in the list.
export function TopicTitle({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`topic-${slug}`} default="none" share="help-title">
      <span className="block w-fit">{children}</span>
    </ViewTransition>
  );
}
