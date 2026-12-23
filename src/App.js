import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import {
  fetchTopAlbums,
  fetchNewAlbums,
  fetchSongs,
  fetchGenres,
} from "./api/api";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    fetchTopAlbums().then(setTopAlbums);
    fetchNewAlbums().then(setNewAlbums);
    fetchSongs().then(setSongs);
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Section title="Top Albums" data={topAlbums} type="album" defaultCarousel={false} />
      <Section title="New Albums" data={newAlbums} type="album" />
      <Section
        title="Songs"
        data={songs}
        type="song"
        filterSource={fetchGenres}
        showToggle={false}
      />
    </>
  );
}

export default App;
