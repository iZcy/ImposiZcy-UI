import React from 'react';

export interface ImageGalleryProps {
  images: Array<{
    id: string;
    url: string;
    filename: string;
    created_at: string;
  }>;
  onSelect?: (image: { id: string; url: string }) => void;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, onSelect }) => {
  if (images.length === 0) {
    return <div className="ipz-gallery-empty">No images yet</div>;
  }

  return (
    <div className="ipz-image-gallery">
      {images.map((img) => (
        <div
          key={img.id}
          className="ipz-gallery-item"
          onClick={() => onSelect?.({ id: img.id, url: img.url })}
        >
          <img src={img.url} alt={img.filename} />
          <span>{img.filename}</span>
        </div>
      ))}
    </div>
  );
};
