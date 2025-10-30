import { getArticles } from "./services/getarticles";
import Card from "./components/card_article";

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Daftar Artikel</h1>
      <ul className="grid grid-cols-2 gap-4">
        {articles.map((article: any) => (
          <li key={article.id} className="border p-3 rounded">
            <Card
              img={article.urlImage}
              title={article.title}
              desc={article.description}
              author={article.author}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
