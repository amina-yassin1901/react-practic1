import TrainRoute from "../trainRoute";

function TrainRoutesList({ routesData }) {
  return (
    <ul>
      {routesData.map((route) => {
        return (
          <li>
            <TrainRoute
              key={route.id}
              trainName={route.trainName}
              startStation={route.startStation}
              endStation={route.endStation}
              departureTime={route.departureTime}
              arrivalTime={route.arrivalTime}
              price={route.price}
            />
          </li>
        );
      })}
    </ul>
  );
}
export default TrainRoutesList;
