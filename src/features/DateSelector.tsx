interface Props {
  start: string;
  end: string;
  onStartChange: (val: string) => void;
  onEndChange: (val: string) => void;
}

export const DateSelector = ({ start, end, onStartChange, onEndChange }: Props) => (
  <div className="flex flex-wrap gap-4 bg-slate-800 p-4 rounded-xl border border-slate-700">
    <div className="flex flex-col">
      <label className="text-xs text-slate-400 mb-1">Cycle Start</label>
      <input 
        type="date" value={start} 
        onChange={(e) => onStartChange(e.target.value)}
        className="bg-slate-900 border border-slate-600 p-2 rounded text-emerald-400 outline-none focus:ring-1 focus:ring-emerald-500"
      />
    </div>
    <div className="flex flex-col">
      <label className="text-xs text-slate-400 mb-1">Cycle End</label>
      <input 
        type="date" value={end} 
        onChange={(e) => onEndChange(e.target.value)}
        className="bg-slate-900 border border-slate-600 p-2 rounded text-rose-400 outline-none focus:ring-1 focus:ring-rose-500"
      />
    </div>
  </div>
);