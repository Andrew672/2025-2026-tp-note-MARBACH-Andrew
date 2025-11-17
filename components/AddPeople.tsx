
import React from "react";
import Personne from "./personne";
import { Text, TextInput, TouchableOpacity, View } from "react-native";


interface AddPeopleProps {
  onAdd: (personne: Personne) => void;
}

function AddPeople({ onAdd }: AddPeopleProps) {
    const [nom, setNom] = React.useState('');
    const [prenom, setPrenom] = React.useState('');

    return (
         <View>
        <Text style={{fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginVertical: 16}}>Nouveau Personnage</Text>
            <TextInput placeholder="Nom" style={{padding: 2, borderColor: 'gray', borderWidth: 1, margin: 3, borderRadius: 2}} 
                onChangeText={newText => setNom(newText)} 
                value={nom} />
            <TextInput placeholder="Prénom" style={{padding: 2, borderColor: 'gray', borderWidth: 1, margin: 3, borderRadius: 2}}
                onChangeText={newText => setPrenom(newText)}
                value={prenom}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
                <TouchableOpacity
                    style={{
                        backgroundColor: 'gray',
                        borderRadius: 5,
                        alignItems: 'center',
                        padding: 10,
                        flex: 1,
                        marginRight: 5,
                    }}
                    onPress={() => {
                        setNom('');
                        setPrenom('');
                    }}
                >
                    <Text style={{ color: 'white' }}>Annuler</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={{
                        backgroundColor: 'green',
                        borderRadius: 5,
                        alignItems: 'center',
                        padding: 10,
                        flex: 1,
                        marginRight: 5,
                    }}
                    onPress={() => {
                        if (nom && prenom) {
                            onAdd({ id: Date.now().toString(), nom, prenom });
                            setNom('');
                            setPrenom('');
                        }
                    }}
                >
                    <Text style={{ color: 'white' }}>Ajouter</Text>
                </TouchableOpacity>
                
            </View>

        </View>

    );
}

export default AddPeople;