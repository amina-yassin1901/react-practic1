import DestinationImage from "../destimationImage";
import DestinationInfo from "../destinationInfo";
import DestinationStats from "../destinationStats";

function TravelCard({ cardInfo }) {
  return (
    <div style={{ border: "2px solid green" }}>
      <DestinationImage name={cardInfo.name} imageUrl={cardInfo.imageUrl} />
      <DestinationInfo description={cardInfo.description} />
      <DestinationStats stats={cardInfo.stats} />
    </div>
  );
}
export default TravelCard;
