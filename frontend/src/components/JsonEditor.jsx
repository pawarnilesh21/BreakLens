import Editor from '@monaco-editor/react';
import { Braces, Trash2, AlignLeft } from 'lucide-react';

const JsonEditor = ({ title, value, onChange }) => {
  const isValidJSON = () => {
    if (!value.trim()) return null;

    try {
      JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  };

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(value);
      onChange(JSON.stringify(parsed, null, 2));
    } catch {
      return;
    }
  };

  const isValid = isValidJSON();

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-slate-800 bg-[#111827]">

      {/* Editor header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">

        <div className="flex items-center gap-2">
          <Braces size={18} className="text-indigo-400" />

          <h3 className="text-sm font-semibold text-slate-200">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={formatJSON}
            disabled={!isValid}
            className="flex cursor-pointer items-center gap-1 text-xs text-slate-400 transition hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <AlignLeft size={15} />
            Format
          </button>

          <button
            type="button"
            onClick={() => onChange('')}
            className="flex cursor-pointer items-center gap-1 text-xs text-slate-400 transition hover:text-red-400"
          >
            <Trash2 size={15} />
            Clear
          </button>
        </div>

      </div>

      {/* Code editor */}
      <Editor
        height="350px"
        language="json"
        theme="vs-dark"
        value={value}
        onChange={(newValue) => onChange(newValue ?? '')}
        loading={
          <p className="text-sm text-slate-400">
            Loading editor...
          </p>
        }
        options={{
          ariaLabel: title,
          minimap: { enabled: false },
          fontSize: 14,
          lineHeight: 23,
          lineNumbers: 'on',
          automaticLayout: true,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          tabSize: 2,
          folding: true,
          padding: { top: 16, bottom: 16 },
        }}
      />

      {/* Editor footer */}
      <div className="flex items-center justify-between border-t border-slate-800 px-4 py-2">

        <span className="text-xs text-slate-400">
          {value.length} characters
        </span>

        <span
          aria-live="polite"
          className={`text-xs font-medium ${
            isValid === null
              ? 'text-slate-500'
              : isValid
                ? 'text-emerald-400'
                : 'text-red-400'
          }`}
        >
          {isValid === null
            ? 'Awaiting input'
            : isValid
              ? '● Valid JSON'
              : '● Invalid JSON'}
        </span>

      </div>
    </div>
  );
};

export default JsonEditor;