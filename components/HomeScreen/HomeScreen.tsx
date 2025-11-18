import {
  View,
  StyleSheet,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { Text, Button, FAB, Badge } from "react-native-paper";

import { useEffect, useState, useRef } from "react";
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
  const [, setQuery] = useState<string>("");
  const scrollRef = useRef<ScrollView | null>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    // Simuler un chargement asynchrone pour afficher le loader
    const t = setTimeout(() => {
      const allJobs = ExtractJobsService.getAllJobs();
      setJobs(allJobs);
      setLoading(false);
    }, 350);

    return () => clearTimeout(t);
  }, []);

  const renderJobs = (jobs: Annonce[]) => {
    return jobs.map((job) => <JobDisplay key={job.id} job={job} />);
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset?.y ?? 0;
    setShowScrollTop(y > 300);
  };

  return (
    <View style={{ flex: 1, marginBottom: 60  }}>
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1, padding: 16 }}
        contentContainerStyle={{ paddingBottom: 120 }}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginVertical: 12,
          }}
        >
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>
            Liste des Jobs
          </Text>
          <View style={{ position: "relative" }}>
            <Button
              mode="contained"
              onPress={() => navigation.navigate("Favorites")}
              labelStyle={{ fontSize: 14 }}
              icon="heart"
              compact={true}
            >
              Favoris
            </Button>
            <Badge
              size={20}
              style={{ position: "absolute", top: -6, right: -6 }}
            >
              {favorites.length}
            </Badge>
          </View>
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

        <Text style={{ textAlign: "center", marginVertical: 8 }}>
          Jobs trouvés: {jobs.length}
        </Text>
        {loading ? (
          <View style={styles.loaderWrapper}>
            <ActivityIndicator size="large" />
          </View>
        ) : (
          renderJobs(jobs)
        )}
      </ScrollView>
      {showScrollTop && (
        <FAB
          small
          icon="arrow-up"
          onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
          style={styles.fab}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 16,
    bottom: 80,
  },
  loaderWrapper: {
    height: 220,
    justifyContent: "center",
    alignItems: "center",
  },
});
