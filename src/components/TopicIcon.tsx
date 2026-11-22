import React from 'react';
import {
  Terminal,
  Layers,
  Type,
  Search,
  ArrowDownUp,
  Repeat,
  Columns2,
  Hash,
  GitFork,
  SquareStack,
  ListFilter,
  FolderTree,
  Network,
  Boxes,
  Share2,
  Sparkles,
  Undo2,
  Cpu,
  Binary,
  Code,
  LucideProps,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Terminal,
  Layers,
  Type,
  Search,
  ArrowDownUp,
  Repeat,
  Columns2,
  Hash,
  GitFork,
  SquareStack,
  ListFilter,
  FolderTree,
  Network,
  Boxes,
  Share2,
  Sparkles,
  Undo2,
  Cpu,
  Binary,
};

interface TopicIconProps extends LucideProps {
  name: string;
}

export function TopicIcon({ name, ...props }: TopicIconProps) {
  const IconComponent = iconMap[name] || Code;
  return <IconComponent {...props} />;
}
