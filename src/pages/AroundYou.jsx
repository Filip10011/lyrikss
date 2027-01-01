import React, { useState } from "react";
import { useSelector } from "react-redux";

import { Error, Loader, SongCard } from "../components";
import {
  useGetCountryChartsQuery,
  useGetSongsByCountryQuery,
} from "../redux/services/shazamCore";

const WORLDWIDE = { id: "3155776842", name: "Worldwide" };

const AroundYou = () => {
  const [chartId, setChartId] = useState(WORLDWIDE.id);
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { data: charts = [WORLDWIDE] } = useGetCountryChartsQuery();
  const { data, isFetching, error } = useGetSongsByCountryQuery(chartId);

  const country = charts.find(({ id }) => id === chartId)?.name;

  return (
    <div className="flex flex-col">
      <div className="w-full flex justify-between items-center sm:flex-row flex-col mt-4 mb-10">
        <h2 className="font-bold text-3xl text-white text-left">
          Around you <span className="font-black">{country}</span>
        </h2>

        <select
          aria-label="Country"
          onChange={(e) => setChartId(e.target.value)}
          value={chartId}
          className="bg-black text-gray-300 p-3 text-sm rounded-lg outline-none sm:mt-0 mt-5"
        >
          {charts.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {isFetching && <Loader title="Loading songs around you..." />}
      {!isFetching && error && <Error />}

      {!isFetching && !error && (
        <div className="flex flex-wrap sm:justify-start justify-center gap-8">
          {data?.map((song, i) => (
            <SongCard
              key={song.key}
              song={song}
              isPlaying={isPlaying}
              activeSong={activeSong}
              data={data}
              i={i}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AroundYou;
