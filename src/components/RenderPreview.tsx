import React from 'react';

export interface RenderPreviewProps {
  imageUrl?: string;
  loading?: boolean;
  error?: string;
}

export const RenderPreview: React.FC<RenderPreviewProps> = ({
  imageUrl,
  loading = false,
  error,
}) => {
  if (loading) {
    return <div className="ipz-render-preview ipz-loading">Rendering...</div>;
  }

  if (error) {
    return <div className="ipz-render-preview ipz-error">{error}</div>;
  }

  if (!imageUrl) {
    return <div className="ipz-render-preview ipz-empty">No preview available</div>;
  }

  return (
    <div className="ipz-render-preview">
      <img src={imageUrl} alt="Rendered output" style={{ maxWidth: '100%' }} />
    </div>
  );
};
