import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SectionList, Image, Button } from 'react-native';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const pokemon = [
  {data : [
    {key: "Mr.Mime", img: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_122-2x.png"},
    {key: "Hypno", img: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_97-2x.png"},
  ],
  title: "Psychic",
  bg: '#E5A7CB',
  icon: "eye"
  },
  {data : [
    {key: "Vaporeon", img: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_134-2x.png"},
    {key: "Tentacruel", img: "https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_73-2x.png"}
  ],
  title: "Water",
  bg: "#7DD3F6",
  icon: "water"
  }
]

const RenderPokemon = ({item}) => {
  return  <View style={styles.pokemoncont}>
            <Text style={styles.pokemontext}>{item.key}</Text>
            <Image source={{uri: item.img}} style={styles.pokemoncard} />
          </View>
}

const TextHEader = ({})=>{

}

export default function App() {
  return (
    <View>
      <View style={styles.addpokecontainer}>
        <Button style={styles.addpokeButton} title='Add Pokemon'/>
      </View>
      <SectionList style={styles.pokemonlist} sections={pokemon} renderItem={RenderPokemon}
        renderSectionHeader={({section:{title, bg, icon}})=>(
        <View style={[{flexDirection: "row", justifyContent: "center", backgroundColor: bg}, styles.header]}>
          <FontAwesome6 name={icon} size={20} />
          <Text style={styles.headerText} >{title}</Text>
        </View>
      )}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addpokecontainer: {
    padding: 20,
    borderWidth: 2
  },
  header: {
    textAlign: "center",
    borderWidth: 2,
    padding: 10,
    marginTop: 20,
  },
  headerText: {
    textTransform: "uppercase",
    fontWeight: "bold",
    fontSize: 20,
    marginLeft: 10
  },
  addpokeButton: {
    width: 10,
    backgroundColor: "green",
    margin: 10
  },
  pokemoncard: {
    width: 263.6,
    height: 368,
  },
  pokemontext: {
    alignSelf: 'center',
    flex: 1,
    fontWeight: "bold",
    margin: "auto"
  },
  pokemoncont:{
    flexDirection: "row",
    padding: 10,
    padding: 10,
    borderWidth: 2,
    backgroundColor: "#E6E6FA"
  },
  pokemonlist:{
    marginLeft: 10,
    marginRight: 10,
    marginBottom: 50,
  },
});