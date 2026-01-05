import BookList from "./components/BookList";

function App() {
  const books = [
    {
      title: "Naruto",
      author: "Kapishan",
      description:
        "It's a very powerful people story.",
    },
    {
      title: "Harry Potter",
      author: "Thuva",
      description:
        "It's a Amazing Magician noval.",
    },
    {
      title: "The Ghost",
      author: "Roni",
      description:
        "A novel depicting the Ghost and the  Dream.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold text-white mb-8">
        Book List
      </h1>

      <BookList books={books} />
    </div>
  );
}

export default App;
