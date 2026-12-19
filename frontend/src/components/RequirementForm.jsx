import { Plus, Trash2 } from 'lucide-react';

const types = ['string', 'number', 'boolean', 'object', 'array', 'null'];

const RequirementForm = ({ requirements, onChange }) => {
  const addRequirement = () => {
    onChange([
      ...requirements,
      {
        id: crypto.randomUUID(),
        component: '',
        path: '',
        type: 'string',
        required: true,
      },
    ]);
  };

  const updateRequirement = (id, field, value) => {
    onChange(
      requirements.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeRequirement = (id) => {
    onChange(requirements.filter((item) => item.id !== id));
  };

  const inputStyle =
    'w-full rounded-lg border border-slate-700 bg-[#090d15] px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-indigo-500';

  return (
    <section className="rounded-xl border border-slate-800 bg-[#111827] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Component Requirements
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Define which API fields your frontend components depend on.
          </p>
        </div>

        <button
          type="button"
          onClick={addRequirement}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-400 transition hover:bg-indigo-500/20"
        >
          <Plus size={16} />
          Add Field
        </button>
      </div>

      {requirements.length === 0 ? (
        <div className="mt-5 rounded-lg border border-dashed border-slate-700 py-8 text-center">
          <p className="text-sm text-slate-400">
            No component requirements added.
          </p>

          <p className="mt-1 text-xs text-slate-500">
            You can still compare JSON structures without requirements.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {requirements.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 items-end gap-4 border-t border-slate-800 pt-4 sm:grid-cols-2 lg:grid-cols-[2fr_2fr_1.3fr_1fr_auto]"
            >
              <label>
                <span className="mb-2 block text-xs text-slate-400">
                  Component
                </span>

                <input
                  type="text"
                  placeholder="ProfileCard"
                  value={item.component}
                  onChange={(e) =>
                    updateRequirement(item.id, 'component', e.target.value)
                  }
                  className={inputStyle}
                />
              </label>

              <label>
                <span className="mb-2 block text-xs text-slate-400">
                  Field Path
                </span>

                <input
                  type="text"
                  placeholder="user.email"
                  value={item.path}
                  onChange={(e) =>
                    updateRequirement(item.id, 'path', e.target.value)
                  }
                  className={inputStyle}
                />
              </label>

              <label>
                <span className="mb-2 block text-xs text-slate-400">
                  Expected Type
                </span>

                <select
                  value={item.type}
                  onChange={(e) =>
                    updateRequirement(item.id, 'type', e.target.value)
                  }
                  className={inputStyle}
                >
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex cursor-pointer items-center gap-2 py-2.5 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={item.required}
                  onChange={(e) =>
                    updateRequirement(item.id, 'required', e.target.checked)
                  }
                  className="h-4 w-4 accent-indigo-500"
                />
                Required
              </label>

              <button
                type="button"
                aria-label="Remove requirement"
                onClick={() => removeRequirement(item.id)}
                className="flex cursor-pointer items-center justify-center rounded-lg p-3 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default RequirementForm;