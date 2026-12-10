type EffluxaBrandProps = {
  className?: string;
};

export default function EffluxaBrand({ className = "" }: EffluxaBrandProps) {
  return (
    <span className={`effluxa-brand-lockup ${className}`.trim()}>
      <span className="effluxa-brand-mark" aria-hidden="true">
        <img src="/brand/effluxa-mark-light.svg" alt="" />
      </span>
      <span className="effluxa-brand-word" aria-hidden="true">
        <span>Eff</span>
        <span>luxa</span>
      </span>
    </span>
  );
}
