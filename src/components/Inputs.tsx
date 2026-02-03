interface InputProps {
  onChange?: (e: any) => void;
  placeholder: string;
  label: string;
  reference?: any;
}

function Input({ onChange, placeholder, label, reference }: InputProps) {
  return (
    <div className="flex flex-col items-start w-full">
      <label>{label}</label>
      <input
        type="text"
        className="px-4 py-2 rounded w-full border border-gray-300"
        onChange={onChange}
        ref={reference}
        placeholder={placeholder}
      />
    </div>
  );
}

export default Input;
