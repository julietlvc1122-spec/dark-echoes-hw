import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  // info of the episodes
  function EpisodeDetails({ selectedEpisode }) {
    if (!selectedEpisode) {
      return (
        <section className="details">
          <h2>Episode details</h2>
          <p>Select an episode to learn more.</p>
        </section>
      );
    }

    return (
      <section className="details">
        <h2>{selectedEpisode.title}</h2>
        <p>{selectedEpisode.id}</p>
        <p>{selectedEpisode.description}</p>
      </section>
    );
  }
  // list of episodes that we can select from
  function Season({ episodes, setSelectedEpisode }) {
    return (
      <section className="episodes">
        <h2>Episodes</h2>
        <ul className="episodes">
          {episodes.map((episode) => (
            <li key={episode.id} onClick={() => setSelectedEpisode(episode)}>
              {episode.title}
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return (
    <>
      <header>
        <h1>Episodes in season 1 </h1>
      </header>
      <main>
        <Season episodes={episodes} setSelectedEpisode={setSelectedEpisode} />
        <EpisodeDetails selectedEpisode={selectedEpisode} />
      </main>
    </>
  );
}
