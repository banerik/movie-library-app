export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const str = String(dateString);
  const match = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    const year = match[1];
    const monthIndex = parseInt(match[2], 10) - 1;
    const day = match[3];
    const monthNames = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];
    const monthStr = monthNames[monthIndex] || "JAN";
    return `${day}.${monthStr}.${year}.`;
  }
  try {
    const date = new Date(str);
    if (isNaN(date.getTime())) return str;
    const day = date.getUTCDate().toString().padStart(2, "0");
    const monthNames = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];
    const month = monthNames[date.getUTCMonth()];
    const year = date.getUTCFullYear();
    return `${day}.${month}.${year}.`;
  } catch (e) {
    return str;
  }
};

export const transformMovie = (movie) => {
  if (!movie) return null;
  return {
    id: movie.id,
    title: movie.title,
    release_date: movie.release_date,
    formatted_release_date: formatDate(movie.release_date),
    overview: movie.overview,
    is_favorite: !!movie.is_favorite,
    genre: movie.genre,
  };
};
