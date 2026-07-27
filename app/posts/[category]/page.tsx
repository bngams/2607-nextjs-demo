export default async function CategoryPage({ params }: { params: { category: string } }) {
  const { category } = await params;
  console.log('Category:', category);
  return (
    <div>
      <h1>Posts in category: {category}</h1>
    </div>
  );
}