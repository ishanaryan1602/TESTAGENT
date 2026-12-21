/** Every picture, one under the other, down the left half of the page. */
export function ProductGallery({ name, images }: { name: string; images: string[] }) {
  return (
    <ul>
      {images.map((src, index) => (
        <li key={src}>
          <img
            src={src}
            alt={`${name}, picture ${index + 1}`}
            loading={index < 2 ? 'eager' : 'lazy'}
            className="bg-muted aspect-[9/10] w-full object-cover"
          />
        </li>
      ))}
    </ul>
  );
}
