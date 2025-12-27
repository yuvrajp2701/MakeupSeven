import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import { useNavigation } from '@react-navigation/native';

interface Props {
  placeholder?: string;
}

const DUMMY_LOCATIONS = [
  {
    id: '1',
    title: 'New Delhi',
    subtitle: 'Street Delhi, India',
  },
  {
    id: '2',
    title: 'New Delhi metro station',
    subtitle: 'Ajmeri Gate, New Delhi, India',
  },
  {
    id: '3',
    title: 'New Friends Colony',
    subtitle: 'South Delhi, India',
  },
];

const LocationSearchInput: React.FC<Props> = ({
  placeholder = 'Search for area, street name',
}) => {
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(DUMMY_LOCATIONS);

  const handleSearch = (text: string) => {
    setQuery(text);

    const filtered = DUMMY_LOCATIONS.filter(item =>
      item.title.toLowerCase().includes(text.toLowerCase())
    );

    setResults(filtered);
  };

  const handleSelectLocation = () => {
    navigation.navigate('ReferralCode' as never);
  };

  return (
    <View>
      {/* Search Box */}
      <View style={styles.searchBox}>
        <FontAwesome name="search" size={18} color="#9B9B9B" style={{ marginLeft: 6 }} />
        <TextInput
          value={query}
          onChangeText={handleSearch}
          placeholder={placeholder}
          placeholderTextColor="#9B9B9B"
          style={styles.searchInput}
        />
      </View>

      {/* Results */}
      {query.length > 0 && (
        <View style={styles.listWrapper}>
          <FlatList
            data={results}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.resultItem}
                onPress={handleSelectLocation}
              >
                <FontAwesome name="map-marker" size={18} color="#7B4DFF" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.resultTitle}>{item.title}</Text>
                  <Text style={styles.resultSub}>{item.subtitle}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        paddingHorizontal: 14,
        height: 60,
        borderWidth: 2.5,
        borderColor: '#c4aaffea',
        marginBottom: 4,
    },

    searchInput: {
        flex: 1,
        fontSize: 19,
        marginLeft: 13,
        color: '#333',
    },
    listWrapper: {
        borderRadius: 16,
        paddingVertical: 4,
    },
    resultItem: {
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: 10,
        marginBottom: 7,
        borderRadius: 12,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderColor: '#eee',
    },

    resultTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#393838ff',
    },

    resultSub: {
        fontSize: 14,
        color: '#414141ff',
        marginTop: 5,
        marginLeft: -25,
    },
});

export default LocationSearchInput;
