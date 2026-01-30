function TrainRoute({
  trainName,
  startStation,
  endStation,
  departureTime,
  arrivalTime,
  price,
}) {
  return (
    <div>
      <h4>{trainName}</h4>
      <p>
        {startStation}
        <br />
        {endStation}
        <br />
        {departureTime}
        <br />
        {arrivalTime}
        <br />
        {price} <br />
      </p>
    </div>
  );
}
export default TrainRoute;
