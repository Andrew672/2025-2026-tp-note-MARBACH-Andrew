import Personne from "./personne";
import { ScrollView, Text, View } from "react-native";

interface PersonneListProps {
  personnes: Array<Personne>;
}

function PersonneList({ personnes }: PersonneListProps) {
  return (
    <ScrollView style={{ padding: 16 }}>
      {personnes.map((personne) => (
        <View key={personne.id} style={{ marginBottom: 8 }}>
          <Text>
            {personne.prenom} {personne.nom}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

export default PersonneList;
