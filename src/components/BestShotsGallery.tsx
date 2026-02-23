import { useState } from 'react';
import { bestShots } from '../data/sampleData';

interface PhotoModalProps {
  photo: typeof bestShots[0];
  onClose: () => void;
}

function PhotoModal({ photo, onClose }: PhotoModalProps) {
  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={photo.url}
            alt={photo.title}
            className="w-full h-[60vh] object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-2">{photo.title}</h3>
          <p className="text-slate-600 mb-4">{photo.location}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">Camera</p>
              <p className="font-semibold text-slate-900">{photo.camera}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">Lens</p>
              <p className="font-semibold text-slate-900">{photo.lens}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">Aperture</p>
              <p className="font-semibold text-slate-900">{photo.aperture}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">Shutter</p>
              <p className="font-semibold text-slate-900">{photo.shutterSpeed}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">ISO</p>
              <p className="font-semibold text-slate-900">{photo.iso}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BestShotsGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<typeof bestShots[0] | null>(null);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">Best Shots Gallery</h3>
        <span className="text-sm text-slate-500">{bestShots.length} featured</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {bestShots.map((photo) => (
          <button
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100"
          >
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white font-medium text-sm truncate">{photo.title}</p>
              <p className="text-white/80 text-xs truncate">{photo.location}</p>
            </div>
          </button>
        ))}
      </div>
      {selectedPhoto && (
        <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      )}
    </div>
  );
}
