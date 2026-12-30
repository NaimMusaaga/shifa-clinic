import React from 'react';
import { ShieldPlus } from 'lucide-react';

const DetailedSection = ({ title, desc, img, reverse }) => (
  <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 py-16`}>
    <div className="flex-1 text-right">
      <h3 className="text-4xl font-black text-slate-900 mb-6">{title}</h3>
      <p className="text-lg text-slate-500 leading-relaxed font-medium mb-8">{desc}</p>
      <ul className="space-y-4">
        {['Modern Teknoloji', 'Acısız İşlem', 'Hızlı İyileşme'].map((item) => (
          <li key={item} className="flex items-center justify-end gap-3 font-bold text-blue-600">
            {item} <ShieldPlus size={20} />
          </li>
        ))}
      </ul>
    </div>
    <div className="flex-1 w-full h-[400px] bg-slate-200 rounded-[4rem] overflow-hidden shadow-2xl">
      <img src={img} alt={title} className="w-full h-full object-cover" />
    </div>
  </div>
);