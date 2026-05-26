export const Spinner = ({ size = 'md', label = 'Loading...' }: { size?: 'sm' | 'md' | 'lg'; label?: string }) => {
  const sizes = { sm: 'h-6 w-6', md: 'h-10 w-10', lg: 'h-16 w-16' };
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className={`${sizes[size]} relative`}>
        <div className="absolute inset-0 rounded-full border-2 border-espresso-200" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-espresso-600 animate-spin" />
      </div>
      <p className="font-sans text-sm text-espresso-500 tracking-widest uppercase">{label}</p>
    </div>
  );
};
