import { useParams } from "react-router-dom";
import ActorDetails from "../pages/actors/ActorDetails";
import ContentDetails from "../pages/content/ContentDetails";

export function MovieDetailsRoute() {
  const { id } = useParams();
  return <ContentDetails isMovie id={Number(id)} />;
}

export function TvDetailsRoute() {
  const { id } = useParams();
  return <ContentDetails isMovie={false} id={Number(id)} />;
}

export function ActorDetailsRoute() {
  const { id } = useParams();
  return <ActorDetails id={Number(id)} />;
}
