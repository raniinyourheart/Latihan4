export async function getArticles() {
  try {
    const res = await fetch("http://localhost:8001/api/test/getarticle");
    const data = await res.json();
    return data.data; // ambil hanya array artikelnya
  } catch (error) {
    console.error("Gagal ambil data artikel:", error);
    return [];
  }
}
