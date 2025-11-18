import React from "react";
import { View, Text, Button } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { addFavorite, removeFavorite } from "../../store/favoritesSlice";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView } from "react-native-gesture-handler";

interface JobsProps {
  id: string;
  email: string;
  poste: string;
  entreprise: string;
  ville: string;
  codePostal: string | null;
  rue: string;
  numeroRue: string;
  entreprisePhoto: string;
  description: string;
  date: string;
  telephone: string;
  salaireAnnuel: number;
}

type RootStackParamList = {
  Home: undefined;
  JobDetail: { job: JobsProps };
};

type Props = NativeStackScreenProps<RootStackParamList, "JobDetail">;

export default function JobDetailScreen({ route, navigation }: Props) {
  const { job } = route.params;
  const dispatch = useDispatch();
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );
  const isFavorite = favorites.some((fav) => fav.id === job.id);

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 8,
          textAlign: "center",
        }}
      >
        {job.poste}
      </Text>

      <Text style={{ marginBottom: 8, fontSize: 18, fontWeight: "bold" }}>
        Informations
      </Text>

      <Text style={{ marginBottom: 8 }}>
        {" "}
        Saire annuel : {job.salaireAnnuel} €{" "}
      </Text>
      <Text style={{ marginBottom: 8 }}> Adresse email RH : {job.email} </Text>
      <Text style={{ marginBottom: 8 }}> Numéro RH : {job.telephone} </Text>
      <Text style={{ marginBottom: 8 }}> Date de l'annonce : {job.date} </Text>

      <Text style={{ marginBottom: 8, fontSize: 18, fontWeight: "bold" }}>
        Entreprise
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          marginBottom: 16,
        }}
      >
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text style={{ marginBottom: 8, fontSize: 15 }}>
            {job.entreprise}
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 15 }}>
            Ville : {job.ville}
          </Text>
          <Text style={{ marginBottom: 8, fontSize: 15 }}>
            Adresse : {job.numeroRue} {job.rue}{" "}
            {job.codePostal ? job.codePostal : ""}
          </Text>
        </View>
      </View>

      <Text style={{ marginBottom: 8, fontSize: 18, fontWeight: "bold" }}>
        Description
      </Text>

      <Text style={{ color: "gray", marginBottom: 16 }}>{job.description}</Text>

      <Button title="Retour" onPress={() => navigation.goBack()} />
      {isFavorite ? (
        <Button
          title="Supprimer des Favoris"
          color="red"
          onPress={() => dispatch(removeFavorite(job.id))}
        />
      ) : (
        <Button
          title="Ajouter aux Favoris"
          color="green"
          onPress={() => dispatch(addFavorite(job))}
        />
      )}
    </ScrollView>
  );
}
