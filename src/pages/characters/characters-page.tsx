import { useState, useEffect } from "react";
import { baseUrl } from "../../utils/api";
import style from "./characters-page.module.css";
import CharacterGrid from "./components/character-grid/CharacterGrid";
import Button from "../../uikit/button/button";
import Input from "../../uikit/input/input";

type Character = {
  id: number;
  name: string;
  gender: string;
  image: string;
  status: string;
  species: string;
};

function CharactersPage() {
  const [error, setError] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [data, setData] = useState<Character[]>([]);
  const [page, setPage] = useState<number>(1);
  const [prev, setPrev] = useState(null);
  const [next, setNext] = useState(null);
  const [query, setQuery] = useState("");
  const [noResults, setNoResults] = useState<boolean>(false);

  useEffect(() => {
    setPage(1);
  }, [query]);

  function handlePrev() {
    setPage((prev) => prev - 1);
  }

  function handleNext() {
    setPage((prev) => prev + 1);
  }

  useEffect(() => {
    async function fetchData() {
      try {
        setIsloading(true);
        setError(false);
        setNoResults(false);
        setData([]);

        const q = query.trim();
        const url =
          q === ""
            ? `${baseUrl}?page=${page}`
            : `${baseUrl}?page=${page}&name=${encodeURIComponent(q)}`;
        const res = await fetch(url);
        if (!res.ok) {
          throw "err";
        }
        const result = await res.json();
        setPrev(result.info.prev);
        setNext(result.info.next);
        setData(result.results);
        console.log(result);
      } catch (err) {
        setError(true);
        console.log(err);
      } finally {
        setIsloading(false);
      }
    }
    fetchData();
  }, [page, query]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <div>
      <div className={style.search}>
        <Input
          value={query}
          onChange={handleSearch}
          placeholder="Search Here"
        />
      </div>

      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong</p>}
      {!isLoading && !error && noResults && <p>No results</p>}
      {!isLoading && !error && <CharacterGrid items={data} />}

      <div className={style.btn}>
        <Button onClick={handlePrev} disabled={!prev} className={style.prev}>
          prev
        </Button>
        <Button onClick={handleNext} disabled={!next} className={style.next}>
          Next
        </Button>
      </div>
    </div>
  );
}

export default CharactersPage;
