type SearchBarProps = {
  defaultValue?: string;
  action?: string;
};

export function SearchBar({ defaultValue = "", action = "/" }: SearchBarProps) {
  return (
    <form
      action={action}
      method="GET"
      role="search"
      className="flex w-full max-w-xl items-center gap-2"
    >
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        required
        placeholder="Search a cinematic mood… e.g. neon noir"
        className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white/40 focus:bg-white/10"
      />
      <button
        type="submit"
        className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-80"
      >
        Search
      </button>
    </form>
  );
}
