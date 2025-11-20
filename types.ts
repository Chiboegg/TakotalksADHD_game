export interface Quote {
  id: string;
  text: string;
  dateCollected?: number;
}

export interface GachaponProps {
  isSpinning: boolean;
  onSpin: () => void;
}

export interface ResultCardProps {
  text: string;
  onSave: () => void;
  onShare: () => void;
  onClose: () => void;
  isSaved: boolean;
}

export interface CollectionProps {
  items: Quote[];
  onClose: () => void;
  onRemove: (id: string) => void;
}