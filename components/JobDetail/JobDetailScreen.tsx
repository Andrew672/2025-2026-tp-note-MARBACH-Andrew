import React from "react";
import { View, Text, TouchableOpacity, Linking, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { addFavorite, removeFavorite } from "../../store/favoritesSlice";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScrollView } from "react-native-gesture-handler";
import { Button } from "react-native-paper";
import { Annonce } from "../../models/types";

const handleCall = async (phone: string) => {
  if (!phone) return;
  const cleaned = phone.replace(/\s+/g, "");
  const url = `tel:${cleaned}`;
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Impossible", "L'appareil ne peut pas passer d'appels.");
    }
  } catch (e) {
    console.warn("call error", e);
    Alert.alert("Erreur", "Impossible d'initier l'appel.");
  }
};

const handleEmail = async (email: string) => {
  if (!email) return;
  const url = `mailto:${email}`;
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("Impossible", "Aucun client mail disponible.");
    }
  } catch (e) {
    console.warn("email error", e);
    Alert.alert("Erreur", "Impossible d'ouvrir le client mail.");
  }
};

type RootStackParamList = {
  Home: undefined;
  JobDetail: { job: Annonce };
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
    <ScrollView style={{ flex: 1, padding: 16, marginBottom: 60 }}>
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
      <TouchableOpacity
        onPress={() => handleEmail(job.email)}
        activeOpacity={0.7}
      >
        <Text style={{ marginBottom: 8, color: "#424242ff" }}>
          Adresse email RH : {job.email}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleCall(job.telephone)}
        activeOpacity={0.7}
      >
        <Text style={{ marginBottom: 8, color: "#424242ff" }}>
          Numéro RH : {job.telephone}
        </Text>
      </TouchableOpacity>
      <Text style={{ marginBottom: 8 }}>
        {" "}
        Date de l'annonce :{" "}
        {new Date(job.date).toLocaleDateString("fr-FR")}{" "}
      </Text>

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

      {isFavorite ? (
        <Button
          icon={"heart-remove"}
          mode="contained"
          buttonColor="red"
          style={{ marginBottom: 16 }}
          onPress={() => dispatch(removeFavorite(job.id))}
        >
          Supprimer des Favoris
        </Button>
      ) : (
        <Button
          icon={"heart-plus"}
          mode="contained"
          buttonColor="green"
          style={{ marginBottom: 16 }}
          onPress={() => dispatch(addFavorite(job))}
        >
          Ajouter aux Favoris
        </Button>
      )}

      <Button
        mode="contained"
        onPress={() => navigation.goBack()}
        style={{ marginBottom: 16 }}
      >
        Retour
      </Button>
    </ScrollView>
  );
}
