import React from 'react';

export interface TemplateCardProps {
  name: string;
  slug: string;
  description?: string;
  dimensions?: { width: number; height: number };
  tags?: Array<{ name: string; value: string }>;
  isActive?: boolean;
  onEdit?: () => void;
  onRender?: () => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  name,
  slug,
  description,
  dimensions,
  tags = [],
  isActive = true,
  onEdit,
  onRender,
}) => {
  return (
    <div className={`ipz-template-card ${isActive ? 'active' : 'inactive'}`}>
      <div className="ipz-card-header">
        <h4>{name}</h4>
        <span className="ipz-slug">{slug}</span>
      </div>
      {description && <p>{description}</p>}
      {dimensions && (
        <div className="ipz-dimensions">
          {dimensions.width} x {dimensions.height}px
        </div>
      )}
      {tags.length > 0 && (
        <div className="ipz-tags">
          {tags.map((t, i) => (
            <span key={i} className="ipz-tag">
              {t.name}: {t.value}
            </span>
          ))}
        </div>
      )}
      <div className="ipz-card-actions">
        {onEdit && <button onClick={onEdit}>Edit</button>}
        {onRender && <button onClick={onRender}>Render</button>}
      </div>
    </div>
  );
};
