function DestinationImage({ imageUrl, name }) {
  return (
    <div>
      <h1>{name}</h1>
      <img src={imageUrl} alt={name} />
    </div>
  );
}
export default DestinationImage;
