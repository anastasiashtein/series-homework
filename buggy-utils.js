export const getDramas = series => series.filter(show => show.genre === "Drama");

export const getEpisodeById = (season, idText) =>
  season.episodes.find(episode => episode.id === Number(idText));

export const addEpisodeToFirstSeason = (show, episode) => {
  const updatedFirstSeason = {
    ...show.seasons[0],
    episodes: [...show.seasons[0].episodes, episode]
  };
  return {
    ...show,
    seasons: [updatedFirstSeason, ...show.seasons.slice(1)]
  };
};