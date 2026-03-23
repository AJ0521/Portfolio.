import { motion } from 'framer-motion';

type NumberedHeaderProps = {
  number: string;
  label: string;
  isInView: boolean;
  delay?: number;
};

export function NumberedHeader({ number, label, isInView, delay = 0 }: NumberedHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay }}
      className="text-center mb-12 md:mb-16"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 mb-4">
        <span className="font-display text-4xl md:text-6xl font-bold text-primary/35 tabular-nums leading-none">
          {number}
        </span>
        <span className="hidden sm:block h-10 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
        <span className="text-[11px] md:text-xs font-body tracking-[0.35em] uppercase text-primary/75 text-center max-w-[20rem] sm:max-w-none">
          {label}
        </span>
      </div>
      <div className="glow-line max-w-lg mx-auto" />
    </motion.div>
  );
}

type MediaPlaceholderProps = {
  variant: 'diagram' | 'mockup';
  subtitle?: string;
};

export function MediaPlaceholder({ variant, subtitle }: MediaPlaceholderProps) {
  const top =
    variant === 'diagram' ? 'Upload your diagram image' : 'Upload mockup image';
  return (
    <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-dashed border-primary/25 bg-gradient-to-br from-card/80 via-secondary/20 to-background flex flex-col items-center justify-center gap-3 p-8 text-center">
      <p className="text-[11px] font-body uppercase tracking-[0.25em] text-muted-foreground">{top}</p>
      {subtitle ? (
        <p className="text-sm text-foreground/70 font-body max-w-sm leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}
