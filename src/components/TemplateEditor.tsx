import React, { useState } from 'react';

export interface TemplateEditorProps {
  initialHtml?: string;
  initialSchema?: string;
  onSave?: (data: { html: string; schema: string }) => void;
}

export const TemplateEditor: React.FC<TemplateEditorProps> = ({
  initialHtml = '',
  initialSchema = '{}',
  onSave,
}) => {
  const [html, setHtml] = useState(initialHtml);
  const [schema, setSchema] = useState(initialSchema);

  return (
    <div className="ipz-template-editor">
      <div className="ipz-editor-section">
        <h3>HTML Template</h3>
        <textarea
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          rows={12}
          style={{ width: '100%', fontFamily: 'monospace', fontSize: '13px' }}
        />
      </div>
      <div className="ipz-editor-section">
        <h3>Data Schema (JSON)</h3>
        <textarea
          value={schema}
          onChange={(e) => setSchema(e.target.value)}
          rows={8}
          style={{ width: '100%', fontFamily: 'monospace', fontSize: '13px' }}
        />
      </div>
      {onSave && (
        <button onClick={() => onSave({ html, schema })}>Save Template</button>
      )}
    </div>
  );
};
