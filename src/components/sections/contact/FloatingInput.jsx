import { useState } from 'react';

/**
 * FloatingInput
 * A text input / textarea with a label that floats above the field
 * once it has content or focus, for a polished form interaction.
 */
export default function FloatingInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  textarea = false,
  required = true,
}) {
  const [focused, setFocused] = useState(false);
  const isFloating = focused || (value && value.length > 0);
  const Tag = textarea ? 'textarea' : 'input';

  return (
    <div className="relative">
      <Tag
        id={name}
        name={name}
        type={!textarea ? type : undefined}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        rows={textarea ? 5 : undefined}
        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 pt-6 pb-2.5 text-mist placeholder-transparent outline-none focus:border-cyan/60 focus:bg-white/[0.05] transition-colors duration-300 resize-none"
      />
      <label
        htmlFor={name}
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-body ${
          isFloating
            ? 'top-2 text-[11px] text-cyan'
            : 'top-1/2 -translate-y-1/2 text-sm text-mist/40'
        }`}
      >
        {label}
      </label>
    </div>
  );
}
