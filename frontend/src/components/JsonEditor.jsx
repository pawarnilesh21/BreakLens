import Editor from '@monaco-editor/react';
import { Braces, Trash2, AlignLeft } from 'lucide-react';

// Custom BreakLens editor theme
const configureEditor = (monaco) => {
  monaco.editor.defineTheme('breaklens-dark', {
    base: 'vs-dark',
    inherit: true,

    rules: [
      {
        token: 'string.key.json',
        foreground: 'A5B4FC',
      },
      {
        token: 'string.value.json',
        foreground: '86EFAC',
      },
      {
        token: 'number',
        foreground: 'FDBA74',
      },
      {
        token: 'keyword',
        foreground: 'C084FC',
      },
      {
        token: 'delimiter',
        foreground: '94A3B8',
      },
    ],

    colors: {
      'editor.background': '#0D1320',
      'editor.foreground': '#E2E8F0',
      'editorLineNumber.foreground': '#64748B',
      'editorLineNumber.activeForeground': '#A5B4FC',
      'editorCursor.foreground': '#818CF8',
      'editor.lineHighlightBackground': '#151E30',
      'editor.lineHighlightBorder': '#151E30',
      'editor.selectionBackground': '#3730A380',
      'editor.inactiveSelectionBackground': '#312E8150',
      'editorIndentGuide.background1': '#1E293B',
      'editorIndentGuide.activeBackground1': '#475569',
      'scrollbarSlider.background': '#33415580',
      'scrollbarSlider.hoverBackground': '#475569',
      'scrollbarSlider.activeBackground': '#64748B',
    },
  });
};

const JsonEditor = ({ title, value, onChange }) => {
  // Validate JSON syntax
  const isValidJSON = () => {
    if (!value.trim()) return null;

    try {
      JSON.parse(value);
      return true;
    } catch {
      return false;
    }
  };

  // Format JSON with indentation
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
    <div className="min-w-0 overflow-hidden rounded-xl border border-slate-800 bg-[#111827] transition focus-within:border-indigo-500/60">

      {/* Editor header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">

        <div className="flex items-center gap-2">
          <Braces
            size={18}
            className="text-indigo-400"
          />

          <h3 className="text-sm font-semibold text-slate-200">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={formatJSON}
            disabled={!isValid}
            className="flex cursor-pointer items-center gap-1 text-xs text-slate-400 transition hover:text-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <AlignLeft size={15} />
            Format
          </button>

          <button
            type="button"
            onClick={() => onChange('')}
            disabled={!value}
            className="flex cursor-pointer items-center gap-1 text-xs text-slate-400 transition hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 size={15} />
            Clear
          </button>

        </div>
      </div>

      {/* Code editor */}
      <Editor
        height="300px"
        language="json"
        theme="breaklens-dark"
        beforeMount={configureEditor}
        value={value}
        onChange={(newValue) => onChange(newValue ?? '')}
        loading={
          <p className="text-sm text-slate-400">
            Loading editor...
          </p>
        }
        options={{
          ariaLabel: title,

          placeholder: `Paste your ${title.toLowerCase()} here...`,

          minimap: { enabled: false },

          fontSize: 14,
          lineHeight: 23,

          lineNumbers: 'on',
          lineNumbersMinChars: 3,

          automaticLayout: true,
          scrollBeyondLastLine: false,

          wordWrap: 'on',
          tabSize: 2,
          insertSpaces: true,

          folding: true,
          glyphMargin: false,

          smoothScrolling: true,
          cursorBlinking: 'smooth',

          renderLineHighlight: 'line',

          padding: {
            top: 16,
            bottom: 16,
          },

          scrollbar: {
            verticalScrollbarSize: 7,
            horizontalScrollbarSize: 7,
          },

          bracketPairColorization: {
            enabled: true,
          },
        }}
      />

      {/* Editor footer */}
      <div className="flex items-center justify-between border-t border-slate-800 px-4 py-2">

        <span className="text-xs text-slate-400">
          {value.length.toLocaleString()} characters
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