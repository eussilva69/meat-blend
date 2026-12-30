import type { ReactNode } from 'react';

type SectionHeadProps = {
  title: ReactNode;
  /** id do <h2>, para o aria-labelledby da <section>. */
  titleId: string;
  lead?: ReactNode;
  /** Link ou botão ao lado do título. */
  action?: ReactNode;
};

export function SectionHead({ title, titleId, lead, action }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div>
        <h2 className="h2" id={titleId}>
          {title}
        </h2>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
      {action}
    </div>
  );
}
