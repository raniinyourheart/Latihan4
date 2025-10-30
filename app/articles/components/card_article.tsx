type CardProps = {
  img: string;
  title: string;
  desc: string;
  author: string;
};

export default function Card({ img, title, desc, author }: CardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <img src={img} alt={title} className="rounded w-full h-48 object-cover mb-3" />
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-600 mb-2">{desc}</p>
      <p className="text-sm text-gray-500">Oleh: {author}</p>
    </div>
  );
}
