import { createElement, type ComponentType, type ReactElement, type ReactNode } from 'react';

export interface StoryProps {
  /** Export name of the story. */
  story: string;
  /** Overrides from the playground. */
  args?: Record<string, unknown>;
}

type Args = Record<string, unknown>;
type Decorator = (Story: ComponentType, context: object) => ReactNode;

interface StoryObject {
  component?: ComponentType<Args>;
  args?: Args;
  render?: ComponentType<Args>;
  decorators?: Decorator[];
}

/**
 * Renders the stories in a file without Storybook: args, `render` and
 * decorators are all these stories use, and its runtime would be a large
 * download for every visitor.
 */
export function storyRenderer(file: object): ComponentType<StoryProps> {
  const stories = file as Record<string, StoryObject> & { default: StoryObject };
  const meta = stories.default;

  return function StoryRenderer({ story: name, args }: StoryProps) {
    const story = stories[name];
    const render = story.render ?? meta.render ?? meta.component;
    if (!render) return null;
    const element = createElement(render, { ...meta.args, ...story.args, ...args });
    const decorators = [...(story.decorators ?? []), ...(meta.decorators ?? [])];
    return decorators.reduce<ReactElement>(
      (inner, decorate) => <>{decorate(() => inner, {})}</>,
      element,
    );
  };
}
