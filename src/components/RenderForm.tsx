import React, { useState } from 'react';

export interface RenderFormProps {
  templateSlug: string;
  dataSchema?: Record<string, unknown>;
  onSubmit: (data: { template_slug: string; data: Record<string, unknown>; format?: string }) => void;
  loading?: boolean;
}

export const RenderForm: React.FC<RenderFormProps> = ({
  templateSlug,
  onSubmit,
  loading = false,
}) => {
  const [jsonData, setJsonData] = useState('{}');
  const [format, setFormat] = useState('png');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(jsonData);
      onSubmit({ template_slug: templateSlug, data: parsed, format });
    } catch {
      alert('Invalid JSON data');
    }
  };

  return (
    <form className="ipz-render-form" onSubmit={handleSubmit}>
      <h3>Render: {templateSlug}</h3>
      <div>
        <label>Data (JSON)</label>
        <textarea
          value={jsonData}
          onChange={(e) => setJsonData(e.target.value)}
          rows={10}
          style={{ width: '100%', fontFamily: 'monospace' }}
        />
      </div>
      <div>
        <label>Output Format</label>
        <select value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="png">PNG</option>
          <option value="jpeg">JPEG</option>
          <option value="webp">WebP</option>
        </select>
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Rendering...' : 'Render'}
      </button>
    </form>
  );
};
