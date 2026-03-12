import { Handle, Position } from '@xyflow/react';
import { Artist } from '../data';

export function ArtistNode({ data }: { data: { artist: Artist, isHighlighted: boolean, isDimmed: boolean } }) {
  return (
    <div className={`px-4 py-3 shadow-md rounded-xl bg-white border-2 ${data.isHighlighted ? 'border-emerald-500 shadow-emerald-200' : data.isDimmed ? 'border-slate-200 opacity-40' : 'border-slate-200'} transition-all duration-300 w-48`}>
      <Handle type="target" position={Position.Top} className="w-2 h-2 !bg-slate-400" />
      <div className="flex flex-col items-center text-center">
        <img src={data.artist.imageUrl} alt={data.artist.name} className="w-16 h-16 rounded-full object-cover mb-3 border border-slate-200 shadow-sm" referrerPolicy="no-referrer" />
        <div className="font-serif font-semibold text-sm text-slate-800 leading-tight">{data.artist.name}</div>
        <div className="text-xs text-slate-500 font-mono mt-1.5">{data.artist.lifespan}</div>
      </div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 !bg-slate-400" />
    </div>
  );
}
