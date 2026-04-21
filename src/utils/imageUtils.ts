export const getPlaceholderImage = (
  width: number,
  height: number,
  text: string,
) => {
  const encodedText = encodeURIComponent(text);
  return `https://placehold.co/${width}x${height}?font=playfair-display&text=${encodedText}`;
};
