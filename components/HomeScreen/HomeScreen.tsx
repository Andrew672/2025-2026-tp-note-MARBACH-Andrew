import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Text, Button } from "react-native-paper";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import Search from "../Search";
import { Annonce } from "../../models/types";
import ExtractJobsService from "../../service/ExtractJobsService";
import JobDisplay from "../JobDetail/JobDisplay";

type RootStackParamList = {
  Home: undefined;
  Favorites: undefined;
};

export function HomeScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );

  const [jobs, setJobs] = useState<Annonce[]>([]);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    const allJobs = ExtractJobsService.getAllJobs();
    setJobs(allJobs);
  }, []);

  const renderJobs = (jobs: Annonce[]) => {
    return jobs.map((job) => <JobDisplay key={job.id} job={job} />);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginVertical: 12,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Liste des Jobs</Text>
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Favorites")}
          labelStyle={{ fontSize: 14 }}
          icon="heart"
          compact={true}
        >
          Favoris ({favorites.length})
        </Button>
      </View>

      <Search
        onSearch={(q) => {
          setQuery(q);
          if (q.trim() === "") {
            setJobs(ExtractJobsService.getAllJobs());
          } else {
            const filteredJobs = ExtractJobsService.searchJob(q);
            setJobs(filteredJobs);
          }
        }}
      />

      {query.trim() !== "" && (
        <Text style={{ textAlign: "center", marginVertical: 8 }}>
          Jobs trouvés: {jobs.length}
        </Text>
      )}

      {renderJobs(jobs)}
    </ScrollView>
  );
}
