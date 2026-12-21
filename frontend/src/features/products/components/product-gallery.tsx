/** Every picture at once, two to a row, so the page scrolls through them. */
export function ProductGallery({ name, images }: { name: string; images: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-1">
      {images.map((src, index) => (
        <li key={src}>
          <img
            src={src}
            alt={`${name}, picture ${index + 1}`}
            loading={index < 2 ? 'eager' : 'lazy'}
            className="bg-muted aspect-[3/4] w-full object-cover"
          />
        </li>
      ))}
    </ul>
  );
}
