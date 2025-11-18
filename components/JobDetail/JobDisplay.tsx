import * as React from "react";
import { Button, Card, Text } from "react-native-paper";

import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Annonce } from "../../models/types";

type RootStackParamList = {
  Home: undefined;
  JobDetail: { job: Annonce };
};

function JobDisplay({ job }: { job: Annonce }) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <Card
      style={{
        marginBottom: 24,
        padding: 16,
        backgroundColor: "#f2f2f2",
        borderRadius: 8,
      }}
    >
      <Card.Content>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 8 }}>
          {job.poste}
        </Text>
        <Text style={{ marginBottom: 8 }}>
          Entreprise : {job.entreprise} - {job.email}{" "}
        </Text>
        <Text style={{ marginBottom: 16 }}>
          Date de publication : {new Date(job.date).toLocaleDateString("fr-FR")}
        </Text>

        <Button
          mode="contained"
          onPress={() => navigation.navigate("JobDetail", { job: job })}
        >
          Voir les détails
        </Button>
      </Card.Content>
    </Card>
  );
}
export default JobDisplay;
