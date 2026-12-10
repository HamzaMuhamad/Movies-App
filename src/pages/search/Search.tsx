
import { useLoaderData, useSearchParams } from "react-router-dom";
import type {
  iMultiContentSearchResult,
  iMultiPersonSearchResult,
  iMultiSearchContent,
} from "../../util/API";
import ContentCard from "../content/ContentCard";
import ActorCard from "../actors/ActorCard";


export default function Search(): React.JSX.Element {
  const data = useLoaderData<iMultiSearchContent>();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query")?.trim() ?? "";
  const movies = data.results.filter(
    (item): item is iMultiContentSearchResult => item.media_type === "movie",
  );
  const tvShows = data.results.filter(
    (item): item is iMultiContentSearchResult => item.media_type === "tv",
  );
  const people = data.results.filter(
    (item): item is iMultiPersonSearchResult => item.media_type === "person",
  );

  return (
    <section className="text-white flex flex-wrap gap-4 px-4 pb-24">
      <h1 className="w-full text-3xl py-3 mt-4 text-center font-bold">
        Search results{query && <> for &ldquo;{query}&rdquo;</>}
      </h1>
      {movies.length > 0 && (
        <h2 className="w-full text-4xl py-3 border-b-2 border-b-off-white mt-4 bg-[#ffffff1a] rounded-lg text-center uppercase font-black tracking-widest">
          Movies
        </h2>
      )}
      {movies.map(item => <ContentCard key={item.id} theContent={item} />)}
      {tvShows.length > 0 && (
        <h2 className="w-full text-4xl py-3 border-b-2 border-b-off-white mt-4 bg-[#ffffff1a] rounded-lg text-center uppercase font-black tracking-widest">
          TV Shows
        </h2>
      )}


      {tvShows.map(item => <ContentCard key={item.id} theContent={item} />)}


      {people.length > 0 && (
        <h2 className="w-full text-4xl py-3 border-b-2 border-b-off-white mt-4 bg-[#ffffff1a] rounded-lg text-center uppercase font-black tracking-widest">
          People
        </h2>
      )}

      
      {people.map(person => <ActorCard key={person.id} person={person} />)}


      {query && data.total_results === 0 && (
        <p className="w-full text-center text-lg">No results found.</p>
      )}
    </section>
  );
}