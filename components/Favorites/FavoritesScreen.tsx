import { ScrollView } from "react-native-gesture-handler";
import { Text } from "react-native-paper";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import JobDisplay from "../JobDetail/JobDisplay";
import { Annonce } from "../../models/types";

export function FavoritesScreen() {
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );

  const renderJobs = (jobs: Annonce[]) => {
    return jobs.map((job) => <JobDisplay key={job.id} job={job} />);
  };

  return (
    <ScrollView>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          textAlign: "center",
          marginVertical: 16,
        }}
      >
        Liste des Favoris
      </Text>
      {favorites.length === 0 ? (
        <Text style={{ textAlign: "center" }}>Aucun film en favoris</Text>
      ) : (
        renderJobs(favorites)
      )}
    </ScrollView>
  );
}
